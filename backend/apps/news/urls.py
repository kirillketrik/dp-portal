from django.urls import path
from . import views

urlpatterns = [
    path('', views.NewsListView.as_view()),
    path('<uuid:uuid>/', views.NewsDetailView.as_view()),
    path('admin/', views.AdminNewsListCreateView.as_view()),
    path('admin/<int:pk>/', views.AdminNewsDetailView.as_view()),
]
