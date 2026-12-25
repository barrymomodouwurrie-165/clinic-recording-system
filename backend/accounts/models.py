from django.contrib.auth.models import AbstractUser
from django.db import models

from .roles import GROUPS


class User(AbstractUser):
    name = models.CharField(max_length=150, blank=True)
    phone = models.CharField(max_length=30, blank=True)

    @property
    def role(self):
        names = {g.name for g in self.groups.all()}
        found = [role for role, group in GROUPS.items() if group in names]
        return found[0] if len(found) == 1 else None


class SignInTries(models.Model):
    username = models.CharField(max_length=150, unique=True)
    wrong = models.PositiveIntegerField(default=0)
    last_wrong = models.DateTimeField()
