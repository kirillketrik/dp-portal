from rest_framework import status
from rest_framework.permissions import IsAdminUser, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.catalog.models import Category
from .models import ContentPage
from .serializers import ContentPageSerializer


class ContentPageView(APIView):
    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAdminUser()]

    def get(self, request, category_id):
        try:
            page = ContentPage.objects.get(category_id=category_id)
        except ContentPage.DoesNotExist:
            return Response({'id': None, 'category': category_id, 'body': '', 'updated_at': None})
        return Response(ContentPageSerializer(page).data)

    def post(self, request, category_id):
        try:
            category = Category.objects.get(pk=category_id)
        except Category.DoesNotExist:
            return Response({'detail': 'Категория не найдена.'}, status=status.HTTP_404_NOT_FOUND)

        page, _ = ContentPage.objects.get_or_create(category=category)
        page.body = request.data.get('body', page.body)
        page.updated_by = request.user
        page.save()
        return Response(ContentPageSerializer(page).data)
