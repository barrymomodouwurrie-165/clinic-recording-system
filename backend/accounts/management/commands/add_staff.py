from getpass import getpass

from django.core.management.base import BaseCommand, CommandError

from accounts.forms import PasswordForm, StaffForm
from accounts.roles import GROUPS, setup_roles


class Command(BaseCommand):
    help = "Create a staff account that can sign in to the clinic pages."

    def add_arguments(self, parser):
        parser.add_argument("role", choices=list(GROUPS))

    def handle(self, *args, **options):
        setup_roles()
        form = StaffForm({"role": options["role"], "name": input("Full name: "), "username": input("Username: ")})
        self.check_form(form)
        password = getpass("Password (it stays hidden while you type): ")
        if password != getpass("Password again: "):
            raise CommandError("The two passwords are different. Nothing was saved.")
        password_form = PasswordForm({"password": password})
        self.check_form(password_form)
        user = form.save(password_form.cleaned_data["password"])
        self.stdout.write(self.style.SUCCESS(f'{user.name} can now sign in as "{user.username}".'))

    def check_form(self, form):
        if not form.is_valid():
            raise CommandError(" ".join(e for errors in form.errors.values() for e in errors))
