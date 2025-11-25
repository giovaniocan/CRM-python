from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SellingViewSet

router = DefaultRouter()
router.register(r'sellings', SellingViewSet, basename='selling')

urlpatterns = [
    path('', include(router.urls)),
]



