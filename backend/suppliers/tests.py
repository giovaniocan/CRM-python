from rest_framework.test import APITestCase
from rest_framework import status
from .models import Supplier

class SupplierTests(APITestCase):
    
    def setUp(self):
        """
        Este método roda ANTES de cada teste.
        Criamos um fornecedor "padrão" aqui para usar nos testes de editar e deletar.
        """
        self.fornecedor = Supplier.objects.create(
            name="Fornecedor Base",
            cnpj="11111111000111",
            email="base@teste.com",
            phone="11999999999",
            address="Rua Teste",
            city="Teste City",
            state="SP"
        )

    def test_1_listar_fornecedores(self):
        """ Teste: Verifica se consegue listar os fornecedores (GET) """
        response = self.client.get('/api/suppliers/')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Verifica se tem pelo menos 1 fornecedor (o que criamos no setUp)
        self.assertGreaterEqual(len(response.data), 1)

    def test_2_criar_fornecedor(self):
        """ Teste: Verifica se consegue criar um novo fornecedor (POST) """
        dados_novo = {
            "name": "Novo Fornecedor Ltda",
            "cnpj": "22222222000122",
            "email": "novo@teste.com",
            "phone": "11888888888",
            "address": "Av Nova",
            "city": "Curitiba",
            "state": "PR"
        }
        
        response = self.client.post('/api/suppliers/', dados_novo)
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        # Verifica se o nome retornado é o mesmo que enviamos
        self.assertEqual(response.data['name'], "Novo Fornecedor Ltda")

    def test_3_atualizar_fornecedor(self):
        """ Teste: Verifica se consegue editar um fornecedor existente (PUT) """
        # Dados para alterar o fornecedor criado no setUp
        dados_atualizados = {
            "name": "Fornecedor Editado",
            "cnpj": self.fornecedor.cnpj, # Mantém o mesmo CNPJ
            "email": "editado@teste.com",
            "phone": "11777777777",
            "address": "Rua Editada",
            "city": "Salvador",
            "state": "BA"
        }
        
        url = f'/api/suppliers/{self.fornecedor.id}/'
        response = self.client.put(url, dados_atualizados)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], "Fornecedor Editado")

    def test_4_deletar_fornecedor(self):
        """ Teste: Verifica se consegue excluir um fornecedor (DELETE) """
        url = f'/api/suppliers/{self.fornecedor.id}/'
        response = self.client.delete(url)
        
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        # Verifica se agora temos 0 fornecedores no banco
        self.assertEqual(Supplier.objects.count(), 0)