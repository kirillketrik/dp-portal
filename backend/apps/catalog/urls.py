from django.urls import path
from . import views

urlpatterns = [
    path('tree/', views.CategoryTreeView.as_view(), name='category-tree'),
    path('reorder/', views.CategoryReorderView.as_view(), name='category-reorder'),
    path('', views.CategoryListCreateView.as_view(), name='category-list-create'),
    path('<int:pk>/', views.CategoryDetailView.as_view(), name='category-detail'),
    path('by-uuid/<uuid:uuid>/', views.CategoryDetailByUuidView.as_view(), name='category-by-uuid'),
]
