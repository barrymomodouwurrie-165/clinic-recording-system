from django.contrib import admin
from django.urls import path, re_path

from accounts import views as accounts
from clinic import views as clinic

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/session", accounts.session),
    path("api/staff", accounts.staff),
    path("api/staff/<int:pk>", accounts.staff_member),
    re_path(r"^(?!admin$|static/|api/).*$", clinic.app, name="app"),
]
