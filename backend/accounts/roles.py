GROUPS = {"reception": "Receptionist", "doctor": "Doctor", "admin": "Admin"}

PERMISSIONS = {
    "reception": [],
    "doctor": [],
    "admin": ["view_user", "add_user", "change_user"],
}


def setup_roles():
    from django.contrib.auth.models import Group, Permission

    for role, name in GROUPS.items():
        group, _ = Group.objects.get_or_create(name=name)
        wanted = Permission.objects.filter(content_type__app_label="accounts", codename__in=PERMISSIONS[role])
        group.permissions.set(wanted)


def set_role(user, role):
    from django.contrib.auth.models import Group

    others = user.groups.exclude(name__in=GROUPS.values())
    user.groups.set([*others, Group.objects.get(name=GROUPS[role])])
