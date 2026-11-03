# Evidencias de Práctica — RA2

---

## Evidencia 1. Login funcionando y Token en Consola

**Descripción:** Inicio de sesión exitoso desde el frontend en React hacia el backend en Django REST Framework mediante JWT. Se aprecia la notificación de éxito en React Toastify y la impresión del token de acceso (`access_token`) devuelto en la consola del navegador para fines de comprobación.

![Evidencia 1 - Login y Token en Consola](capturas/evidencia_01_login_token_consola.png)

*Figura 1. Formulario de inicio de sesión en React comunicándose con Django REST Framework y mostrando la recepción del token JWT en la consola del navegador.*

---

## Evidencia 2. Dashboard Protegido

**Descripción:** Acceso a la ruta privada `/dashboard` resguardada por `AdminLayout` y `AuthContext`. Muestra el saludo de bienvenida con el nombre y correo del usuario activo, los datos personales recuperados en tiempo real mediante el endpoint protegido `/api/auth/me/` y el botón de cierre de sesión.

![Evidencia 2 - Dashboard Protegido](capturas/evidencia_02_dashboard_protegido.png)

*Figura 2. Vista del Dashboard protegido con la información del usuario autenticado obtenida mediante el endpoint /api/auth/me/ y resguardada por el AuthContext.*

---

## Evidencia 3. API de Terceros en el Dashboard

**Descripción:** Widget integrado en el Dashboard que consume en tiempo real la API REST pública externa Advice Slip (`https://api.adviceslip.com/advice`) mediante la función nativa `fetch()`. Cuenta con manejo de estado de carga, captura de errores y botón interactivo para solicitar un nuevo consejo.

![Evidencia 3 - API de Terceros](capturas/evidencia_03_api_terceros_widget.png)

*Figura 3. Integración interactiva de la API REST externa Advice Slip mediante fetch(), permitiendo consultar consejos motivacionales dinámicos en el Dashboard.*

---

## Evidencia 4. Consumo de Web Service SOAP desde Django

**Descripción:** Endpoint implementado en Django (`/api/soap/country/MX/`) que actúa como cliente SOAP utilizando la librería `zeep` contra el servicio web externo `CountryInfoService` (WSDL), transformando la respuesta XML en un objeto JSON estructurado con el nombre del país, capital, código telefónico y moneda.

![Evidencia 4 - Consumo SOAP Django](capturas/evidencia_04_servicio_soap_django.png)

*Figura 4. Endpoint de Django consumiendo el servicio web SOAP externo CountryInfoService mediante la librería Zeep y entregando la respuesta en formato JSON.*

---

## Evidencia 5. Registro Público de Usuarios

**Descripción:** Formulario público de registro en React (`/register`) validado con Formik y Yup. Envía los datos al endpoint `/api/auth/register/` de Django para almacenar la cuenta con contraseña cifrada mediante hash seguro `PBKDF2-SHA256` y muestra la notificación de éxito antes de redirigir al login.

![Evidencia 5 - Registro de Usuario](capturas/evidencia_05_registro_usuario.png)

*Figura 5. Proceso de registro público de un nuevo usuario en React conectado al endpoint /api/auth/register/ de Django.*

---

## Evidencia 6. Repositorio en GitHub

**Descripción:** Repositorio en GitHub (`https://github.com/Chatuvaka/django-practica4`) que contiene la arquitectura completa del proyecto (backend en Django y frontend en React), con dependencias registradas, exclusión de archivos temporales mediante `.gitignore` y confirmación de los cambios realizados.

![Evidencia 6 - Repositorio GitHub](capturas/evidencia_06_repositorio_github.png)

*Figura 6. Repositorio en GitHub conteniendo la arquitectura completa de la aplicación (backend en Django y frontend en React).*
