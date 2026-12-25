import os
import subprocess
import sys

from django.conf import settings
from django.test import SimpleTestCase, TestCase

from accounts.models import User
from accounts.roles import set_role, setup_roles


class AppPageTests(TestCase):
    def test_visitors_are_sent_to_sign_in(self):
        for address in ["/reception", "/patients/1", "/settings"]:
            self.assertRedirects(self.client.get(address), "/sign-in")
        self.assertContains(self.client.get("/"), '<div id="root"></div>')

    def test_every_page_address_opens_the_app(self):
        setup_roles()
        user = User.objects.create_user("amie", password="made-up-pass")
        set_role(user, "reception")
        self.client.force_login(user)
        for address in ["/", "/sign-in", "/reception", "/patients/1/report/print", "/settings"]:
            response = self.client.get(address)
            self.assertEqual(response.status_code, 200, address)
            self.assertContains(response, '<div id="root"></div>')
            self.assertContains(response, "main")

    def test_missing_static_file_is_not_the_app(self):
        self.assertEqual(self.client.get("/static/missing.js").status_code, 404)

    def test_admin_needs_a_login(self):
        self.assertRedirects(self.client.get("/admin/"), "/admin/login/?next=/admin/")
        self.assertRedirects(self.client.get("/admin"), "/admin/", status_code=301, target_status_code=302)


class ProductionSettingsTests(SimpleTestCase):
    def load_settings(self, **extra):
        env = {k: v for k, v in os.environ.items() if k not in ("SECRET_KEY", "DJANGO_DEBUG", "VITE_DEV")}
        return subprocess.run(
            [sys.executable, "-c", "from config import settings as s; print(s.DEBUG, s.SECURE_SSL_REDIRECT, s.VITE_DEV)"],
            cwd=settings.BASE_DIR,
            env={**env, **extra},
            capture_output=True,
            text=True,
        )

    def test_stops_without_a_secret_key(self):
        result = self.load_settings()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("SECRET_KEY must be set", result.stderr)

    def test_production_is_secure_by_default(self):
        self.assertEqual(self.load_settings(SECRET_KEY="x").stdout.split(), ["False", "True", "False"])
