from django.db import models
from apps.catalog.models import Category


class ContentPage(models.Model):
    category = models.OneToOneField(
        Category,
        on_delete=models.CASCADE,
        related_name='content_page',
    )
    body = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    updated_by = models.ForeignKey(
        'auth.User',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
    )

    class Meta:
        verbose_name = 'Страница контента'
        verbose_name_plural = 'Страницы контента'

    def __str__(self):
        return f'Контент: {self.category.name}'
