from django.shortcuts import render
from rest_framework import status, response, decorators

# Create your views here.
def render_test_page(request):
    
    return render(request, "index.html")


@decorators.api_view(["GET"])
def send_data(request):
    return response.Response({
        "data": "Hello world",
    }, status=status.HTTP_200_OK)