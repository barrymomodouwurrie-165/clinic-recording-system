from datetime import timedelta
from io import StringIO
from unittest.mock import patch

from django.contrib.auth.models import Group
from django.core.management import CommandError, call_command
from django.test import Client, TestCase, override_settings

from .models import SignInTries, User
from .roles import set_role, setup_roles

PASSWORD = "made-up-pass"
fast_passwords = override_settings(PASSWORD_HASHERS=["django.contrib.auth.hashers.MD5PasswordHasher"])


@fast_passwords
class StaffTestCase(TestCase):
    @classmethod
    def setUpTestData(cls):
        setup_roles()
        cls.staff = {}
        for username, role in [("amie", "reception"), ("dr", "doctor"), ("boss", "admin")]:
            user = User.objects.create_user(username, password=PASSWORD, name=username.title(), phone="+220 7001234")
            set_role(user, role)
            cls.staff[role] = user

    def sign_in(self, username, password=PASSWORD, keep=True, client=None):
        data = {"username": username, "password": password, "keepSignedIn": keep}
        return (client or self.client).post("/api/session", data, content_type="application/json")

    def send(self, method, path, data):
        return getattr(self.client, method)(path, data, content_type="application/json")


class SignInTests(StaffTestCase):
    def test_each_role_can_sign_in(self):
        for role, user in self.staff.items():
            response = self.sign_in(f" {user.username.upper()} ")
            self.assertEqual(response.status_code, 200)
            self.assertEqual(response.json()["user"]["role"], role)
            self.assertEqual(self.client.get("/api/session").json()["user"]["id"], user.pk)

    def test_wrong_empty_and_inactive_are_refused(self):
        User.objects.filter(username="dr").update(is_active=False)
        for username, password in [("amie", "wrong"), ("amie", ""), ("nobody", PASSWORD), ("dr", PASSWORD)]:
            response = self.sign_in(username, password)
            self.assertEqual(response.status_code, 400)
            self.assertIn("Wrong username or password", response.json()["error"])
        self.assertIsNone(self.client.get("/api/session").json()["user"])

    def test_account_without_exactly_one_role_is_refused(self):
        user = User.objects.create_user("norole", password=PASSWORD)
        self.assertEqual(self.sign_in("norole").status_code, 403)
        self.client.force_login(user)
        self.assertIsNone(self.client.get("/api/session").json()["user"])
        self.assertRedirects(self.client.get("/reception"), "/sign-in")
        user.groups.set(Group.objects.all())
        self.assertEqual(self.sign_in("norole").status_code, 403)

    def test_keep_me_signed_in(self):
        self.sign_in("amie", keep=False)
        self.assertTrue(self.client.session.get_expire_at_browser_close())
        self.client.delete("/api/session")
        self.sign_in("amie", keep=True)
        self.assertFalse(self.client.session.get_expire_at_browser_close())

    def test_sign_out(self):
        self.sign_in("amie")
        self.client.delete("/api/session")
        self.assertIsNone(self.client.get("/api/session").json()["user"])

    def test_requests_from_other_sites_are_blocked(self):
        self.assertEqual(self.sign_in("amie", client=Client(enforce_csrf_checks=True)).status_code, 403)


class LockoutTests(StaffTestCase):
    def wrong(self, times, username="amie"):
        for _ in range(times):
            response = self.sign_in(username, "wrong")
        return response

    def pass_time(self, minutes):
        for tries in SignInTries.objects.all():
            tries.last_wrong -= timedelta(minutes=minutes)
            tries.save()

    def test_locked_after_five_wrong_tries(self):
        self.assertEqual(self.wrong(4).status_code, 400)
        response = self.wrong(1)
        self.assertEqual(response.status_code, 429)
        self.assertIn("Wait 15 minutes", response.json()["error"])
        self.assertEqual(self.sign_in("AMIE ").status_code, 429)
        self.assertEqual(self.sign_in("dr").status_code, 200)

    def test_lock_ends_after_fifteen_minutes(self):
        self.wrong(5)
        self.pass_time(14)
        self.assertIn("Wait 1 minute,", self.wrong(1).json()["error"])
        self.pass_time(1)
        self.assertEqual(self.sign_in("amie").status_code, 200)

    def test_right_password_starts_the_count_again(self):
        self.wrong(4)
        self.assertEqual(self.sign_in("amie").status_code, 200)
        self.assertEqual(self.wrong(4).status_code, 400)

    def test_unknown_usernames_are_treated_the_same(self):
        self.assertEqual(self.wrong(4, "nobody").status_code, 400)
        self.assertEqual(self.wrong(1, "nobody").status_code, 429)

    def test_password_reset_unlocks(self):
        self.wrong(5)
        boss = Client()
        self.sign_in("boss", client=boss)
        boss.patch(f"/api/staff/{self.staff['reception'].pk}", {"password": "brand-new-1"}, content_type="application/json")
        self.assertEqual(self.sign_in("amie", "brand-new-1").status_code, 200)

    def test_django_admin_login_is_locked_too(self):
        User.objects.create_superuser("owner", password=PASSWORD)
        for _ in range(5):
            self.client.post("/admin/login/", {"username": "owner", "password": "wrong"})
        self.client.post("/admin/login/", {"username": "owner", "password": PASSWORD})
        self.assertNotIn("_auth_user_id", self.client.session)
        self.pass_time(15)
        self.client.post("/admin/login/", {"username": "owner", "password": PASSWORD})
        self.assertIn("_auth_user_id", self.client.session)


class StaffAccountTests(StaffTestCase):
    new = {"name": "Awa", "username": "awa", "role": "reception", "phone": "", "password": "first-pass-1"}

    def test_only_admin_can_manage_staff(self):
        path = f"/api/staff/{self.staff['reception'].pk}"
        self.assertEqual(self.send("post", "/api/staff", self.new).status_code, 401)
        for username in ["amie", "dr"]:
            self.sign_in(username)
            self.assertEqual(self.send("post", "/api/staff", self.new).status_code, 403)
            self.assertEqual(self.send("patch", path, {"password": "changed-1"}).status_code, 403)
        self.assertFalse(User.objects.filter(username="awa").exists())

    def test_other_staff_see_only_names_and_roles(self):
        accounts = self.sign_in("amie").json()["accounts"]
        self.assertEqual([a["name"] for a in accounts], ["Amie", "Dr"])
        self.assertEqual(set(accounts[0]), {"id", "name", "role", "active"})
        self.assertEqual(len(self.sign_in("boss").json()["accounts"]), 3)

    def test_admin_adds_staff_who_can_sign_in(self):
        self.sign_in("boss")
        response = self.send("post", "/api/staff", self.new)
        self.assertEqual(response.status_code, 201)
        self.assertNotIn("password", response.json())
        self.assertEqual(self.sign_in("awa", "first-pass-1").json()["user"]["role"], "reception")

    def test_bad_details_are_refused(self):
        self.sign_in("boss")
        for change in [{"username": "AMIE"}, {"username": "a b"}, {"name": " "}, {"role": "owner"}, {"phone": "12"}, {"password": "short"}, {"password": "123456"}, {"password": None}]:
            response = self.send("post", "/api/staff", {**self.new, **change})
            self.assertEqual(response.status_code, 400, change)
            self.assertTrue(response.json()["error"])
        self.assertEqual(User.objects.count(), 3)

    def test_admin_changes_details_and_role(self):
        self.sign_in("boss")
        path = f"/api/staff/{self.staff['reception'].pk}"
        response = self.send("patch", path, {"name": "Amie J", "username": "amie", "role": "doctor", "phone": "+220 9999999"})
        self.assertEqual((response.json()["name"], response.json()["role"]), ("Amie J", "doctor"))
        self.assertEqual(self.sign_in("amie").status_code, 200)

    def test_admin_cannot_change_own_role(self):
        self.sign_in("boss")
        path = f"/api/staff/{self.staff['admin'].pk}"
        self.assertEqual(self.send("patch", path, {"name": "Boss", "username": "boss", "role": "doctor"}).status_code, 400)
        self.assertEqual(self.send("patch", path, {"name": "Chief", "username": "boss", "role": "admin"}).status_code, 200)

    def test_password_reset(self):
        reception = Client()
        self.sign_in("amie", client=reception)
        self.sign_in("boss")
        self.assertEqual(self.send("patch", f"/api/staff/{self.staff['reception'].pk}", {"password": "brand-new-1"}).status_code, 200)
        self.assertIsNone(reception.get("/api/session").json()["user"])
        self.assertEqual(self.sign_in("amie", client=reception).status_code, 400)
        self.assertEqual(self.sign_in("amie", "brand-new-1", client=reception).status_code, 200)
        self.assertEqual(self.send("patch", f"/api/staff/{self.staff['admin'].pk}", {"password": "brand-new-2"}).status_code, 200)
        self.assertEqual(self.client.get("/api/session").json()["user"]["username"], "boss")

    def test_superuser_cannot_be_changed_from_the_clinic_pages(self):
        owner = User.objects.create_superuser("owner", password=PASSWORD)
        set_role(owner, "admin")
        self.sign_in("boss")
        self.assertEqual(self.send("patch", f"/api/staff/{owner.pk}", {"password": "taken-over-1"}).status_code, 404)


@fast_passwords
class CommandTests(TestCase):
    def test_setup_roles_can_run_again(self):
        call_command("setup_roles", stdout=StringIO())
        setup_roles()
        self.assertEqual(Group.objects.count(), 3)

    def add(self, passwords):
        target = "accounts.management.commands.add_staff"
        with patch("builtins.input", side_effect=["Boss", "boss"]), patch(f"{target}.getpass", side_effect=passwords):
            call_command("add_staff", "admin", stdout=StringIO())

    def test_add_staff(self):
        self.add([PASSWORD, PASSWORD])
        user = User.objects.get(username="boss")
        self.assertEqual(user.role, "admin")
        self.assertFalse(user.is_superuser)

    def test_add_staff_refuses_different_passwords(self):
        with self.assertRaises(CommandError):
            self.add([PASSWORD, "something-else"])
        self.assertFalse(User.objects.exists())
