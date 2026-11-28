from django.urls import path
from . import views

urlpatterns=[
    path('students/', views.student_list),
    path('contact/', views.contact_message),
]