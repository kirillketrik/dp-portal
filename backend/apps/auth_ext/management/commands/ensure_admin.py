import os

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = 'Создаёт или обновляет единственного администратора из .env'

    def handle(self, *args, **kwargs):
        User = get_user_model()
        username = os.environ.get('ADMIN_USERNAME')
        password = os.environ.get('ADMIN_PASSWORD')

        if not username or not password:
            self.stderr.write('ADMIN_USERNAME и ADMIN_PASSWORD должны быть заданы в .env')
            return

        user, created = User.objects.get_or_create(
            username=username,
            defaults={'is_staff': True, 'is_superuser': True},
        )
        if not created:
            user.is_staff = True
            user.is_superuser = True

        user.set_password(password)
        user.save()

        verb = 'Создан' if created else 'Обновлён'
        self.stdout.write(self.style.SUCCESS(f'{verb} администратор: {username}'))
