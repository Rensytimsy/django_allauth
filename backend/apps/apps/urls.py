
from django.contrib import admin
from django.urls import path, include
from . import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path("accounts/", include("allauth.account.urls"), name="allauth"),
    path("", views.root_page, name="root-page"),
    path("accounts/profile/", views.root_page, name="profile-page"),
    path("_headless/", include("allauth.headless.urls"), name="headles_urls")
]
