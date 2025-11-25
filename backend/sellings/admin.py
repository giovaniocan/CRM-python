from django.contrib import admin
<<<<<<< HEAD

# Register your models here.
=======
from .models import Selling, SellingItem

class SellingItemInline(admin.TabularInline):
    model = SellingItem
    extra = 1

@admin.register(Selling)
class SellingAdmin(admin.ModelAdmin):
    list_display = ['id', 'client', 'employee', 'total', 'created_at']
    list_filter = ['created_at']
    search_fields = ['client__name', 'employee__name']
    inlines = [SellingItemInline]

@admin.register(SellingItem)
class SellingItemAdmin(admin.ModelAdmin):
    list_display = ['id', 'selling', 'product', 'quantity', 'price', 'subtotal']
    list_filter = ['selling__created_at']
>>>>>>> 54cea38 (feat/crud-sellings)
