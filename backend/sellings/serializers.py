from rest_framework import serializers
from .models import Selling, SellingItem
from clients.serializers import ClientSerializer
from clients.models import Client
from employees.serializers import EmployeeSerializer
from employees.models import Employee
from products.models import Product

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'description',
            'price',
            'quantity_in_stock',
            'low_stock_threshold',
            'is_low_stock',
        ]

class SellingItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(),
        source='product',
        write_only=True
    )

    class Meta:
        model = SellingItem
        fields = ['id', 'product', 'product_id', 'quantity', 'price', 'subtotal']

class SellingSerializer(serializers.ModelSerializer):
    client = ClientSerializer(read_only=True)
    client_id = serializers.PrimaryKeyRelatedField(
        queryset=Client.objects.all(),
        source='client',
        write_only=True
    )
    employee = EmployeeSerializer(read_only=True, required=False, allow_null=True)
    employee_id = serializers.PrimaryKeyRelatedField(
        queryset=Employee.objects.all(),
        source='employee',
        write_only=True,
        required=False,
        allow_null=True
    )
    items = SellingItemSerializer(many=True, read_only=True)

    class Meta:
        model = Selling
        fields = ['id', 'client', 'client_id', 'employee', 'employee_id', 'total', 'items', 'created_at', 'updated_at']

