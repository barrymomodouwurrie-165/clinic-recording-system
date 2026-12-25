from django.shortcuts import redirect, render
from django.views.decorators.cache import never_cache


@never_cache
def app(request):
    signed_in = request.user.is_authenticated and request.user.role is not None
    if not signed_in and request.path not in ("/", "/sign-in"):
        return redirect("/sign-in")
    return render(request, "app.html")
