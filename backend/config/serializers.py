from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        
        # Adiciona os dados que o front precisa
        token['username'] = user.username
        token['is_admin'] = user.is_superuser
        token['is_employee'] = user.groups.filter(name='Funcionarios').exists()
        
        return token