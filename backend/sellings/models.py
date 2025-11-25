from django.db import models
<<<<<<< HEAD

# Create your models here.
=======
from decimal import Decimal
from clients.models import Client
from employees.models import Employee
from products.models import Product

class Selling(models.Model):
    id = models.AutoField(primary_key=True)
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='sellings')
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='sellings')
    total = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Venda #{self.id} - {self.client.name}"

    def calculate_total(self):
        """Calcula o total da venda baseado nos itens"""
        total = Decimal('0.00')
        for item in self.items.all():
            total += item.subtotal
        return total

class SellingItem(models.Model):
    id = models.AutoField(primary_key=True)
    selling = models.ForeignKey(Selling, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    subtotal = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.product.name} x{self.quantity}"

    def save(self, *args, **kwargs):
        """Calcula o subtotal automaticamente"""
        self.subtotal = Decimal(str(self.price)) * Decimal(str(self.quantity))
        super().save(*args, **kwargs)
        # Atualiza o total da venda
        self.selling.total = self.selling.calculate_total()
        self.selling.save()
>>>>>>> 54cea38 (feat/crud-sellings)
