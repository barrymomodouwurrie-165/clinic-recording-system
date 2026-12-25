from django.contrib import admin
from django.urls import path, re_path
from django.views.generic import TemplateView

urlpatterns = [
    path("admin/", admin.site.urls),
    re_path(r"^(?!admin$|static/).*$", TemplateView.as_view(template_name="app.html"), name="app"),
]
