import json
from functools import wraps

from django.contrib.auth import authenticate, login, logout, update_session_auth_hash
from django.http import JsonResponse
from django.views.decorators.cache import never_cache
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_http_methods

from .forms import PasswordForm, StaffForm
from .lockout import minutes_locked, unlock
from .models import User
from .roles import GROUPS


def problem(text, status):
    return JsonResponse({"error": text}, status=status)


def form_problem(form):
    return problem(next(iter(form.errors.values()))[0], 400)


def api(*methods, permission=None, public=False):
    def decorator(view):
        @wraps(view)
        def wrapped(request, *args, **kwargs):
            if not public:
                if not request.user.is_authenticated or request.user.role is None:
                    return problem("Please sign in again.", 401)
                if permission and not request.user.has_perm(permission):
                    return problem("You are not allowed to do this.", 403)
            request.data = {}
            if request.method in ("POST", "PATCH"):
                try:
                    request.data = json.loads(request.body or "{}")
                except ValueError:
                    request.data = None
                if not isinstance(request.data, dict):
                    return problem("The request could not be read.", 400)
            return view(request, *args, **kwargs)

        return never_cache(require_http_methods(methods)(wrapped))

    return decorator


def account_details(user):
    return {
        "id": user.pk,
        "username": user.username,
        "name": user.name or user.username,
        "role": user.role,
        "phone": user.phone,
        "active": user.is_active,
    }


def staff_accounts():
    return User.objects.filter(groups__name__in=GROUPS.values(), is_superuser=False).distinct().order_by("pk")


def session_details(user):
    if not user.is_authenticated or user.role is None:
        return {"user": None, "accounts": []}
    accounts = [account_details(a) for a in staff_accounts().prefetch_related("groups")]
    if not user.has_perm("accounts.view_user"):
        accounts = [{k: a[k] for k in ("id", "name", "role", "active")} for a in accounts if a["role"] != "admin"]
    return {"user": account_details(user), "accounts": accounts}


@ensure_csrf_cookie
@api("GET", "POST", "DELETE", public=True)
def session(request):
    if request.method == "DELETE":
        logout(request)
        return JsonResponse({"user": None, "accounts": []})
    if request.method == "POST":
        username = str(request.data.get("username", "")).strip().lower()
        user = authenticate(request, username=username, password=str(request.data.get("password", "")))
        if user is None:
            minutes = minutes_locked(username)
            if minutes:
                wait = "1 minute" if minutes == 1 else f"{minutes} minutes"
                return problem(f"Too many wrong tries. Wait {wait}, or ask the Admin to reset your password.", 429)
            return problem("Wrong username or password. Please try again.", 400)
        if user.role is None:
            return problem("This account has no role yet. Ask the Admin for help.", 403)
        login(request, user)
        if not request.data.get("keepSignedIn"):
            request.session.set_expiry(0)
    return JsonResponse(session_details(request.user))


@api("POST", permission="accounts.add_user")
def staff(request):
    form = StaffForm(request.data)
    if not form.is_valid():
        return form_problem(form)
    password = PasswordForm(request.data)
    if not password.is_valid():
        return form_problem(password)
    return JsonResponse(account_details(form.save(password.cleaned_data["password"])), status=201)


@api("PATCH", permission="accounts.change_user")
def staff_member(request, pk):
    account = staff_accounts().filter(pk=pk).first()
    if account is None:
        return problem("This staff account was not found.", 404)
    is_self = account.pk == request.user.pk
    if "password" in request.data:
        form = PasswordForm(request.data)
        if not form.is_valid():
            return form_problem(form)
        account.set_password(form.cleaned_data["password"])
        account.save()
        unlock(account.username)
        if is_self:
            update_session_auth_hash(request, account)
        return JsonResponse(account_details(account))
    if is_self and request.data.get("role") != account.role:
        return problem("You can't change your own role.", 400)
    form = StaffForm(request.data, account)
    if not form.is_valid():
        return form_problem(form)
    return JsonResponse(account_details(form.save()))
