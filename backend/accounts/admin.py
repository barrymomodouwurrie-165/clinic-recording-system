from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class StaffAdmin(UserAdmin):
    list_display = ["username", "name", "role", "is_active"]
    fieldsets = [*UserAdmin.fieldsets, ("Clinic", {"fields": ["name", "phone"]})]
