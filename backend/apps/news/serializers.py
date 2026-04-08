from rest_framework import serializers
from .models import NewsArticle


class NewsArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsArticle
        fields = ['id', 'uuid', 'title', 'body', 'is_published', 'published_at', 'updated_at']
        read_only_fields = ['id', 'uuid', 'published_at', 'updated_at']
