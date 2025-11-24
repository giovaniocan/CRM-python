import os
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

class Command(BaseCommand):
    help = 'Cria um superusuário automaticamente se ele não existir'

    def handle(self, *args, **options):
        User = get_user_model()
        
        # Dados "Hardcoded" (Você pode mudar aqui se quiser)
        username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'admin')
        email = os.environ.get('DJANGO_SUPERUSER_EMAIL', 'admin@mojuro.com')
        password = os.environ.get('DJANGO_SUPERUSER_PASSWORD', 'admin123')

        if not User.objects.filter(username=username).exists():
            print(f"Criando superusuário: {username}...")
            User.objects.create_superuser(username=username, email=email, password=password)
            print(f"Superusuário '{username}' criado com sucesso!")
        else:
            print(f"Superusuário '{username}' já existe.")