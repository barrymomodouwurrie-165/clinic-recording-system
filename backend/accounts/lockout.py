import math
from datetime import timedelta

from django.contrib.auth.signals import user_logged_in, user_login_failed
from django.core.exceptions import PermissionDenied
from django.db import transaction
from django.dispatch import receiver
from django.utils import timezone

from .models import SignInTries

MAX_TRIES = 5
LOCK_TIME = timedelta(minutes=15)


def clean(username):
    return str(username or "").strip().lower()[:150]


def minutes_locked(username):
    since = timezone.now() - LOCK_TIME
    tries = SignInTries.objects.filter(username=clean(username), wrong__gte=MAX_TRIES, last_wrong__gt=since).first()
    return math.ceil((tries.last_wrong - since).total_seconds() / 60) if tries else 0


def unlock(username):
    SignInTries.objects.filter(username=clean(username)).delete()


class LockoutBackend:
    def authenticate(self, request, username=None, **credentials):
        if minutes_locked(username):
            raise PermissionDenied


@receiver(user_login_failed)
def count_wrong_try(sender, credentials, **kwargs):
    username = clean(credentials.get("username"))
    if not username or minutes_locked(username):
        return
    now = timezone.now()
    with transaction.atomic():
        SignInTries.objects.filter(last_wrong__lte=now - LOCK_TIME).delete()
        SignInTries.objects.get_or_create(username=username, defaults={"last_wrong": now})
        tries = SignInTries.objects.select_for_update().get(username=username)
        tries.wrong += 1
        tries.last_wrong = now
        tries.save()


@receiver(user_logged_in)
def forget_wrong_tries(sender, user, **kwargs):
    unlock(user.username)
