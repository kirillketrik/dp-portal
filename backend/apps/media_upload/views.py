from rest_framework.parsers import MultiPartParser
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import MediaFile, detect_file_type
from .serializers import MediaFileSerializer


class MediaUploadView(APIView):
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser]

    def post(self, request):
        if 'file' not in request.FILES:
            return Response({'detail': 'Файл не передан.'}, status=400)

        uploaded_file = request.FILES['file']
        file_type = detect_file_type(uploaded_file)

        media = MediaFile.objects.create(
            file=uploaded_file,
            file_type=file_type,
            original_name=uploaded_file.name,
            uploaded_by=request.user,
        )
        return Response(MediaFileSerializer(media, context={'request': request}).data, status=201)
