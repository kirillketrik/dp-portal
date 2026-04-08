from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('django-admin/', admin.site.urls),
    path('api/auth/', include('apps.auth_ext.urls')),
    path('api/categories/', include('apps.catalog.urls')),
    path('api/content/', include('apps.content.urls')),
    path('api/media/', include('apps.media_upload.urls')),
    path('api/news/', include('apps.news.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
