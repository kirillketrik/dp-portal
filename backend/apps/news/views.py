from rest_framework import generics, status
from rest_framework.permissions import IsAdminUser, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import NewsArticle
from .serializers import NewsArticleSerializer


class NewsListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = NewsArticleSerializer

    def get_queryset(self):
        return NewsArticle.objects.filter(is_published=True)


class NewsDetailView(generics.RetrieveAPIView):
    permission_classes = [AllowAny]
    serializer_class = NewsArticleSerializer
    lookup_field = 'uuid'

    def get_queryset(self):
        return NewsArticle.objects.filter(is_published=True)


class AdminNewsListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsAdminUser]
    serializer_class = NewsArticleSerializer
    queryset = NewsArticle.objects.all()


class AdminNewsDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAdminUser]
    serializer_class = NewsArticleSerializer
    queryset = NewsArticle.objects.all()
