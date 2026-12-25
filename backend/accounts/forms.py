from django import forms
from django.contrib.auth.password_validation import validate_password
from django.core.validators import RegexValidator
from django.db import transaction

from .models import User
from .roles import GROUPS, set_role


class StaffForm(forms.Form):
    name = forms.CharField(max_length=150, error_messages={"required": "Enter the staff member's name."})
    username = forms.CharField(
        max_length=150,
        validators=[RegexValidator(r"^[a-z0-9.]+\Z", "Use only letters, numbers and dots, with no spaces.")],
        error_messages={"required": "Choose a username."},
    )
    role = forms.ChoiceField(
        choices=[(r, r) for r in GROUPS],
        error_messages={"required": "Choose what they do.", "invalid_choice": "Choose what they do."},
    )
    phone = forms.CharField(
        required=False,
        validators=[RegexValidator(r"^\+220 \d{7}\Z", "Enter all 7 digits, or leave it empty.")],
    )

    def __init__(self, data, account=None):
        data = dict(data)
        if isinstance(data.get("username"), str):
            data["username"] = data["username"].strip().lower()
        super().__init__(data)
        self.account = account

    def clean_username(self):
        username = self.cleaned_data["username"]
        same = User.objects.filter(username__iexact=username)
        if self.account:
            same = same.exclude(pk=self.account.pk)
        if same.exists():
            raise forms.ValidationError("Another account already uses this username.")
        return username

    @transaction.atomic
    def save(self, password=None):
        user = self.account or User()
        user.name = self.cleaned_data["name"]
        user.username = self.cleaned_data["username"]
        user.phone = self.cleaned_data["phone"]
        if password is not None:
            user.set_password(password)
        user.save()
        set_role(user, self.cleaned_data["role"])
        return User.objects.get(pk=user.pk)


class PasswordForm(forms.Form):
    password = forms.CharField(strip=False, error_messages={"required": "Use at least 6 characters."})

    def clean_password(self):
        password = self.cleaned_data["password"]
        validate_password(password)
        return password
