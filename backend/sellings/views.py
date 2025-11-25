<<<<<<< HEAD
from django.shortcuts import render

# Create your views here.
=======
from rest_framework import viewsets
from .models import Selling, SellingItem
from .serializers import SellingSerializer
from products.models import Product
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status

class SellingViewSet(viewsets.ModelViewSet):
    queryset = Selling.objects.all().order_by('-created_at')
    serializer_class = SellingSerializer

    def create(self, request, *args, **kwargs):
        """Cria uma venda com seus itens"""
        data = request.data.copy()
        items_data = data.pop('items', [])
        
        # Cria a venda
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        selling = serializer.save()
        
        # Cria os itens da venda
        for item_data in items_data:
            product = Product.objects.get(id=item_data['product_id'])
            # Usa o preço do produto se não foi fornecido
            price = item_data.get('price', product.price)
            SellingItem.objects.create(
                selling=selling,
                product=product,
                quantity=item_data['quantity'],
                price=price
            )
        
        # Recalcula o total (já é feito automaticamente no save do SellingItem)
        selling.refresh_from_db()
        
        headers = self.get_success_headers(serializer.data)
        return Response(
            SellingSerializer(selling).data,
            status=status.HTTP_201_CREATED,
            headers=headers
        )

    def update(self, request, *args, **kwargs):
        """Atualiza uma venda e recria seus itens"""
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        data = request.data.copy()
        items_data = data.pop('items', None)

        serializer = self.get_serializer(
            instance,
            data=data,
            partial=partial
        )
        serializer.is_valid(raise_exception=True)
        selling = serializer.save()

        if items_data is not None:
            selling.items.all().delete()
            for item_data in items_data:
                product = Product.objects.get(id=item_data['product_id'])
                price = item_data.get('price', product.price)
                SellingItem.objects.create(
                    selling=selling,
                    product=product,
                    quantity=item_data['quantity'],
                    price=price
                )

        selling.refresh_from_db()
        return Response(SellingSerializer(selling).data)
>>>>>>> 54cea38 (feat/crud-sellings)
