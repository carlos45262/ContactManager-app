
from django.urls import path
from .views import ContactListCreateView, ContactRetrieveUpdateDestroyView, contact_index

urlpatterns = [
    path('contacts/', ContactListCreateView.as_view()), 
    path('contacts/<int:pk>/', ContactRetrieveUpdateDestroyView.as_view()),
    path('javascript-frontend/', contact_index, name='javascript_frontend'),  
]


