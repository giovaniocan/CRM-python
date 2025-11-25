# backend/employees/management/commands/init_admin.py
import os
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group

class Command(BaseCommand):
    help = 'Cria um superusuário e grupos iniciais'

    def handle(self, *args, **options):
        User = get_user_model()
        
        # 1. Criar Grupo de Funcionários se não existir
        if not Group.objects.filter(name='Funcionarios').exists():
            Group.objects.create(name='Funcionarios')
            print("Grupo 'Funcionarios' criado.")

        # 2. Criar Superusuário
        username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'teste')
        email = os.environ.get('DJANGO_SUPERUSER_EMAIL', 'admin@mojuro.com')
        password = os.environ.get('DJANGO_SUPERUSER_PASSWORD', 'teste123')

        if not User.objects.filter(username=username).exists():
            print(f"Criando superusuário: {username}...")
            User.objects.create_superuser(username=username, email=email, password=password)
            print(f"Superusuário '{username}' criado com sucesso!")
        else:
            print(f"Superusuário '{username}' já existe.")