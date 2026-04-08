from rest_framework import serializers
from .models import ContentPage


class ContentPageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContentPage
        fields = ['id', 'category', 'body', 'updated_at']
        read_only_fields = ['updated_at']
