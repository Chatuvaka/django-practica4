from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import (
    UserViewSet,
    MeView,
    RegisterView,
    CountrySoapDetailView,
    CountriesSoapListView,
)

router = DefaultRouter()
router.register('users', UserViewSet, basename='user')

urlpatterns = [
    # Autenticación y registro
    path('auth/me/', MeView.as_view(), name='auth_me'),
    path('auth/register/', RegisterView.as_view(), name='auth_register'),
    path('auth/token/', TokenObtainPairView.as_view(), name='auth_token_pair'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='auth_token_refresh'),

    # Consumo de servicio web SOAP externo
    path('soap/country/<str:code>/', CountrySoapDetailView.as_view(), name='soap_country_detail'),
    path('soap/countries/', CountriesSoapListView.as_view(), name='soap_countries_list'),

    # CRUD administrativo de usuarios
    path('', include(router.urls)),
]
