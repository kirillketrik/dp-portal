from django.urls import path
from . import views

urlpatterns = [
    path('<int:category_id>/', views.ContentPageView.as_view(), name='content-page'),
]
