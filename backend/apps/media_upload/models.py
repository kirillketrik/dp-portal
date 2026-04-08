import mimetypes
from django.db import models


def upload_to(instance, filename):
    return f'{instance.file_type}/{filename}'


class MediaFile(models.Model):
    FILE_TYPES = [
        ('image', 'Изображение'),
        ('file', 'Файл'),
        ('video', 'Видео'),
    ]
    file = models.FileField(upload_to=upload_to)
    file_type = models.CharField(max_length=10, choices=FILE_TYPES)
    original_name = models.CharField(max_length=255)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    uploaded_by = models.ForeignKey(
        'auth.User',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
    )

    class Meta:
        verbose_name = 'Медиафайл'
        verbose_name_plural = 'Медиафайлы'
        ordering = ['-uploaded_at']

    def __str__(self):
        return self.original_name


def detect_file_type(uploaded_file) -> str:
    mime_type, _ = mimetypes.guess_type(uploaded_file.name)
    if mime_type:
        if mime_type.startswith('image/'):
            return 'image'
        if mime_type.startswith('video/'):
            return 'video'
    return 'file'
