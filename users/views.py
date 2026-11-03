from rest_framework import viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi

from .serializers import UserSerializer, UserProfileSerializer, RegisterUserSerializer
from .soap_service import get_country_info_soap, get_popular_countries_soap

User = get_user_model()


class UserViewSet(viewsets.ModelViewSet):
    """
    CRUD Administrativo de usuarios.
    Permite listar, consultar, crear, actualizar (PUT/PATCH) y eliminar usuarios.
    Protegido para que solo usuarios autorizados (administradores/staff) tengan acceso.
    """

    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]


class MeView(APIView):
    """
    Endpoint para consultar los datos personales del usuario autenticado.
    Requiere autenticación JWT válida mediante header 'Authorization: Bearer <access_token>'.
    Retorna exclusivamente ID, Correo electrónico, Nombre, Apellido y Teléfono.
    """

    permission_classes = [permissions.IsAuthenticated]

    @swagger_auto_schema(
        operation_summary="Consultar datos del usuario autenticado",
        operation_description="Devuelve exclusivamente los datos personales del usuario que posee el token JWT sin exponer contraseñas ni hashes.",
        responses={
            200: UserProfileSerializer(),
            401: "No autenticado o token inválido/expirado",
        }
    )
    def get(self, request):
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)


class RegisterView(APIView):
    """
    Endpoint público para el registro de nuevos usuarios en la plataforma.
    Permite a cualquier visitante crear una cuenta con contraseña cifrada con hash seguro.
    """

    permission_classes = [permissions.AllowAny]

    @swagger_auto_schema(
        operation_summary="Registro público de usuarios",
        operation_description="Crea una cuenta de usuario estándar (no administrador) con contraseña protegida mediante hash.",
        request_body=RegisterUserSerializer,
        responses={
            201: openapi.Response(
                description="Usuario registrado exitosamente",
                schema=openapi.Schema(
                    type=openapi.TYPE_OBJECT,
                    properties={
                        'message': openapi.Schema(type=openapi.TYPE_STRING),
                        'user': openapi.Schema(type=openapi.TYPE_OBJECT),
                    }
                )
            ),
            400: "Datos de registro inválidos",
        }
    )
    def post(self, request):
        serializer = RegisterUserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response(
                {
                    'message': 'Usuario registrado exitosamente',
                    'user': {
                        'id': user.id,
                        'email': user.email,
                        'first_name': user.first_name,
                        'last_name': user.last_name,
                        'telefono': user.telefono,
                    }
                },
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CountrySoapDetailView(APIView):
    """
    Servicio Web propio en Django que consume un servicio SOAP público externo (CountryInfoService)
    utilizando la librería Zeep y serializa la respuesta en formato JSON.
    """

    permission_classes = [permissions.AllowAny]

    @swagger_auto_schema(
        operation_summary="Consultar información de país vía SOAP",
        operation_description="Consume el Web Service SOAP externo CountryInfoService para obtener capital, código telefónico, moneda y bandera.",
        responses={
            200: openapi.Response(description="Información del país en JSON"),
        }
    )
    def get(self, request, code='MX'):
        country_data = get_country_info_soap(code)
        return Response(country_data, status=status.HTTP_200_OK)


class CountriesSoapListView(APIView):
    """
    Listado de países populares consultados a través del servicio SOAP externo.
    """

    permission_classes = [permissions.AllowAny]

    @swagger_auto_schema(
        operation_summary="Listado de países vía SOAP",
        operation_description="Retorna una lista de países consultando el servicio web SOAP externo.",
        responses={
            200: openapi.Response(description="Array de países obtenidos de SOAP"),
        }
    )
    def get(self, request):
        countries = get_popular_countries_soap()
        return Response(countries, status=status.HTTP_200_OK)
