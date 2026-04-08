from django.conf import settings
from django.contrib.auth import authenticate
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken


def _set_auth_cookies(response, user):
    refresh = RefreshToken.for_user(user)
    access_token = str(refresh.access_token)
    refresh_token = str(refresh)

    jwt_settings = settings.SIMPLE_JWT
    http_only = jwt_settings.get('AUTH_COOKIE_HTTP_ONLY', True)
    samesite = jwt_settings.get('AUTH_COOKIE_SAMESITE', 'Lax')

    response.set_cookie(
        key='access',
        value=access_token,
        httponly=http_only,
        samesite=samesite,
        secure=not settings.DEBUG,
    )
    response.set_cookie(
        key='refresh',
        value=refresh_token,
        httponly=http_only,
        samesite=samesite,
        secure=not settings.DEBUG,
        max_age=7 * 24 * 3600,
    )
    return response


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        if not username or not password:
            return Response(
                {'detail': 'Введите логин и пароль.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user = authenticate(request, username=username, password=password)
        if user is None:
            return Response(
                {'detail': 'Неверный логин или пароль.'},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        if not user.is_staff:
            return Response(
                {'detail': 'Доступ запрещён.'},
                status=status.HTTP_403_FORBIDDEN,
            )

        refresh = RefreshToken.for_user(user)
        response = Response({'username': user.username, 'access': str(refresh.access_token)})
        return _set_auth_cookies(response, user)


class LogoutView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        response = Response({'detail': 'ok'})
        response.delete_cookie('access')
        response.delete_cookie('refresh')
        return response


class ChangePasswordView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request):
        old_password = request.data.get('old_password')
        new_password = request.data.get('new_password')

        if not old_password or not new_password:
            return Response(
                {'detail': 'Укажите текущий и новый пароль.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user = request.user
        if not user.check_password(old_password):
            return Response(
                {'detail': 'Текущий пароль неверен.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user.set_password(new_password)
        user.save()

        response = Response({'detail': 'Пароль изменён.'})
        return _set_auth_cookies(response, user)


class MeView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        return Response({'username': request.user.username, 'is_staff': request.user.is_staff})
