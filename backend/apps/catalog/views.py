from rest_framework import generics, status
from rest_framework.permissions import IsAdminUser, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Category

from .serializers import CategorySerializer, CategoryDetailSerializer, CategoryWriteSerializer, CategoryReorderSerializer


class CategoryTreeView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = CategorySerializer

    def get_queryset(self):
        return Category.objects.filter(parent=None).prefetch_related(
            'children',
            'children__children',
            'children__children__children',
        )


class CategoryDetailByUuidView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, uuid):
        try:
            category = Category.objects.prefetch_related(
                'children',
                'children__children',
            ).get(uuid=uuid)
        except Category.DoesNotExist:
            return Response({'detail': 'Not found.'}, status=status.HTTP_404_NOT_FOUND)
        serializer = CategoryDetailSerializer(category, context={'request': request})
        return Response(serializer.data)


class CategoryListCreateView(generics.ListCreateAPIView):
    queryset = Category.objects.all()

    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAdminUser()]

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CategoryWriteSerializer
        return CategorySerializer

    def create(self, request, *args, **kwargs):
        serializer = CategoryWriteSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        category = serializer.save()
        return Response(CategorySerializer(category).data, status=status.HTTP_201_CREATED)


class CategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()

    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAdminUser()]

    def get_serializer_class(self):
        if self.request.method in ('PUT', 'PATCH'):
            return CategoryWriteSerializer
        return CategorySerializer

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = CategoryWriteSerializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        category = serializer.save()
        return Response(CategorySerializer(category).data)


class CategoryReorderView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request):
        serializer = CategoryReorderSerializer(data=request.data, many=True)
        serializer.is_valid(raise_exception=True)
        for item in serializer.validated_data:
            Category.objects.filter(pk=item['id']).update(order=item['order'])
        return Response({'status': 'ok'})
