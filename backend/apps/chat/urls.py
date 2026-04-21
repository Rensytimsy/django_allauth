from django.urls import path, include
from . import views

urlpatterns = [
    path("accounts/", include("allauth.urls"), name="auth-urls"),
    path("headless/", include("allauth.headless.urls"), name="headless-endpoint"),
    path("test/", views.send_data, name="test_endpoint")
]