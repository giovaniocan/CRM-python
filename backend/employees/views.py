from rest_framework import viewsets
from django.contrib.auth.models import User, Group # <--- Adicionado Group
from .models import Employee
from .serializers import EmployeeSerializer

class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all().order_by('id')
    serializer_class = EmployeeSerializer

    def perform_create(self, serializer):
        # 1. Salva o funcionário
        employee = serializer.save()
        
        # 2. Cria o usuário de login
        email = employee.email
        senha_padrao = "123456"
        
        if not User.objects.filter(username=email).exists():
            user = User.objects.create_user(username=email, email=email, password=senha_padrao)
            
            # 3. --- NOVO: Adiciona ao grupo 'Funcionarios' ---
            # Garante que o grupo existe ou pega ele
            grupo, _ = Group.objects.get_or_create(name='Funcionarios')
            user.groups.add(grupo)
            # -------------------------------------------------

            print(f"--- LOGIN CRIADO ---")
            print(f"Usuário: {email} | Grupo: Funcionarios")
            print(f"--------------------")