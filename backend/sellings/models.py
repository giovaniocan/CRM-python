from django.db import models
from django.core.exceptions import ValidationError

from decimal import Decimal
from clients.models import Client
from employees.models import Employee
from products.models import Product

class Selling(models.Model):
    id = models.AutoField(primary_key=True)
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='sellings')
    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE,
        related_name='sellings',
        null=True,
        blank=True,
    )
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

    def _update_product_stock(self, delta: int):
        if delta == 0:
            return

        # Atualiza o estoque permitindo números negativos
        current_stock = getattr(self.product, "quantity_in_stock", 0) or 0
        new_stock = current_stock - delta
        self.product.quantity_in_stock = new_stock
        self.product.save(update_fields=["quantity_in_stock"])

    def save(self, *args, **kwargs):
        """Calcula subtotal, ajusta estoque e atualiza o total da venda"""
        if self.pk:
            previous = SellingItem.objects.get(pk=self.pk)
            delta = self.quantity - previous.quantity
            # Para edição, verifica se o novo estoque ficaria negativo
            current_stock = getattr(self.product, "quantity_in_stock", 0) or 0
            # Adiciona de volta a quantidade anterior (já que será subtraída novamente)
            available_stock = current_stock + previous.quantity
            if self.quantity > available_stock:
                raise ValidationError(
                    f"Quantidade indisponível em estoque. Disponível: {available_stock}"
                )
        else:
            previous = None
            delta = self.quantity
            # Para criação, verifica se há estoque suficiente
            current_stock = getattr(self.product, "quantity_in_stock", 0) or 0
            if self.quantity > current_stock:
                raise ValidationError(
                    f"Quantidade indisponível em estoque. Disponível: {current_stock}"
                )

        self.subtotal = Decimal(str(self.price)) * Decimal(str(self.quantity))
        super().save(*args, **kwargs)

        self._update_product_stock(delta)

        self.selling.total = self.selling.calculate_total()
        self.selling.save(update_fields=["total"])

    def delete(self, *args, **kwargs):
        selling = self.selling
        self._update_product_stock(-self.quantity)
        super().delete(*args, **kwargs)
        selling.total = selling.calculate_total()
        selling.save(update_fields=["total"])
