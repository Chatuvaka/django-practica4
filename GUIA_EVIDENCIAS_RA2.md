# GUÍA DE EVIDENCIAS — PRÁCTICA RA2 (DJANGO + REACT + JWT + SOAP)

Esta guía paso a paso te explica cómo obtener y documentar cada una de las 6 capturas de pantalla requeridas para la entrega de tu práctica académica. Sigue el orden establecido y copia los textos sugeridos debajo de cada imagen en tu documento PDF final.

---

## 📋 Preparación Inicial: Iniciar Servidores

Para que todo funcione, debes tener dos terminales abiertas:

### Terminal 1: Backend Django (Puerto 8000)
```bash
.\venv\Scripts\Activate.ps1
python manage.py runserver
```
*El backend responderá en: `http://127.0.0.1:8000/`*

### Terminal 2: Frontend React + Vite (Puerto 5173)
```bash
cd frontend
npm run dev
```
*El frontend estará disponible en: `http://localhost:5173/`*

---

## 📸 Catálogo Ordenado de las 6 Evidencias

---

### Evidencia 1. Login funcionando y Token en Consola

- **Nombre sugerido:** `evidencia_01_login_token_consola.png`
- **Requisito que demuestra:** Inicio de sesión exitoso desde React contra el backend Django vía JWT, recepción del token en consola y notificación visual con Toastify.
- **Programa a abrir:** Navegador Web (Chrome o Edge).
- **URL a abrir:** `http://localhost:5173/login`
- **Credenciales a utilizar:**
  - Correo: `chatuvaka700@gmail.com`
  - Contraseña: Tu contraseña de administrador (por ejemplo `admin123` o la configurada previamente).
- **Procedimiento:**
  1. En el navegador, presiona `F12` (o clic derecho -> *Inspeccionar*) y selecciona la pestaña **Consola** (*Console*).
  2. Llena el formulario con el correo electrónico y la contraseña.
  3. Haz clic en el botón azul **Iniciar Sesión**.
  4. Observa cómo en la consola del navegador se imprime la URL `http://localhost:8000/api/auth/token/` y el texto del token JWT generado (`eyJhbGciOi...`).
  5. En pantalla aparecerá la notificación verde de Toastify: *"¡Inicio de sesión exitoso!"*.
  6. Toma la captura donde se aprecie tanto el formulario con la notificación como el panel de la consola con el token.
- **Qué debe verse claramente:**
  - La URL en la barra de navegación: `http://localhost:5173/login`.
  - El formulario de login con el correo ingresado.
  - La notificación de Toastify.
  - La pestaña Consola mostrando el log con el token JWT devuelto por el backend.
- **Texto sugerido para colocar debajo de la imagen:** *Figura 1. Formulario de inicio de sesión en React comunicándose con Django REST Framework y mostrando la recepción del token JWT en la consola del navegador.*
- **Sección del PDF:** Autenticación y Flujo de Login con JWT.

---

### Evidencia 2. Dashboard Protegido

- **Nombre sugerido:** `evidencia_02_dashboard_protegido.png`
- **Requisito que demuestra:** Acceso al área privada del sistema protegida por `AdminLayout` y `AuthContext`, persistencia de sesión en `localStorage` y despliegue de los datos personales obtenidos desde `/api/auth/me/`.
- **Programa a abrir:** Navegador Web.
- **URL a abrir:** `http://localhost:5173/dashboard`
- **Procedimiento:**
  1. Tras iniciar sesión (o navegando directamente a `/dashboard` si la sesión ya está activa).
  2. Observa la barra de navegación superior con el nombre del proyecto "Tienda Online" y el saludo con el nombre o correo del usuario.
  3. En la tarjeta **Información Personal**, observa los datos devueltos por `/api/auth/me/` (ID, Correo, Nombre, Apellido, Teléfono) y la etiqueta verde *"Endpoint Protegido con JWT"*.
  4. Observa el botón rojo **Cerrar Sesión**.
  5. Opcional: abre las herramientas de desarrollador (`F12`) en la pestaña **Aplicación** -> **Almacenamiento Local** (*Local Storage*) para que se vea la clave `token` almacenada.
  6. Toma la captura de pantalla completa.
- **Qué debe verse claramente:**
  - La ruta `/dashboard`.
  - El banner de bienvenida con el nombre y correo del usuario.
  - La tarjeta con los datos personales cargados dinámicamente desde el backend.
  - El botón de cierre de sesión.
- **Texto sugerido para colocar debajo de la imagen:** *Figura 2. Vista del Dashboard protegido con la información del usuario autenticado obtenida mediante el endpoint /api/auth/me/ y resguardada por el AuthContext.*
- **Sección del PDF:** Rutas Protegidas y AuthContext.

---

### Evidencia 3. API de Terceros en el Dashboard

- **Nombre sugerido:** `evidencia_03_api_terceros_widget.png`
- **Requisito que demuestra:** Consumo real de una API REST externa pública mediante `fetch()` en React (Advice Slip API), mostrando la información en un widget interactivo con botón de actualización.
- **Programa a abrir:** Navegador Web.
- **URL a abrir:** `http://localhost:5173/dashboard`
- **Procedimiento:**
  1. En el Dashboard, ubica la tarjeta central titulada **"Consejo del Día (API REST de Terceros)"**.
  2. Observa la cita entrecomillada con el consejo obtenido desde `https://api.adviceslip.com/advice` y el número de consejo (`#...`).
  3. Haz clic en el botón **"Obtener Otro Consejo"** para comprobar que el widget cambia de contenido dinámicamente y muestra el estado de carga brevemente.
  4. Toma la captura enfocando la tarjeta del consejo o la pantalla completa del Dashboard.
- **Qué debe verse claramente:**
  - El título de la tarjeta con el icono de bombilla.
  - El texto del consejo cargado desde la API externa.
  - El botón funcional de actualización.
  - La nota de subtítulo indicando el consumo de `api.adviceslip.com`.
- **Texto sugerido para colocar debajo de la imagen:** *Figura 3. Integración interactiva de la API REST externa Advice Slip mediante fetch(), permitiendo consultar consejos motivacionales dinámicos en el Dashboard.*
- **Sección del PDF:** Consumo de APIs REST de Terceros.

---

### Evidencia 4. Consumo de Web Service SOAP desde Django

- **Nombre sugerido:** `evidencia_04_servicio_soap_django.png`
- **Requisito que demuestra:** Implementación de un cliente SOAP en Django utilizando la librería `zeep` que consulta el servicio web externo `CountryInfoService` (WSDL), transforma la respuesta a JSON y la expone vía API REST al frontend o navegador.
- **Programa a abrir:** Navegador Web o Postman.
- **URL a abrir:** `http://127.0.0.1:8000/api/soap/country/MX/` (o bien ver el widget SOAP en el Dashboard de React).
- **Procedimiento:**
  1. Abre una nueva pestaña en tu navegador e ingresa directamente a:
     ```text
     http://127.0.0.1:8000/api/soap/country/MX/
     ```
  2. Observa la respuesta JSON devuelta por Django con los datos obtenidos del servicio SOAP:
     ```json
     {
       "iso_code": "MX",
       "name": "Mexico",
       "capital": "Mexico City",
       "phone_code": "52",
       "currency": "MXN",
       "flag_url": "http://www.oorsprong.org/WebSamples.CountryInfo/Flags/Mexico.jpg",
       "source": "SOAP CountryInfoService (Live)"
     }
     ```
  3. Opcional: También puedes mostrar la tercera tarjeta del Dashboard en `http://localhost:5173/dashboard` donde dice **"Servicio Web SOAP (Zeep)"**, con los botones interactivos de países (`MX`, `ES`, `US`, `CO`, `AR`).
  4. Toma la captura donde se aprecie la URL y la respuesta JSON estructurada.
- **Qué debe verse claramente:**
  - La URL `http://127.0.0.1:8000/api/soap/country/MX/`.
  - La estructura JSON con los datos del país consultado mediante SOAP.
  - La propiedad `source: "SOAP CountryInfoService (Live)"` demostrando el consumo real.
- **Texto sugerido para colocar debajo de la imagen:** *Figura 4. Endpoint de Django consumiendo el servicio web SOAP externo CountryInfoService mediante la librería Zeep y entregando la respuesta en formato JSON.*
- **Sección del PDF:** Servicios Web y Protocolo SOAP.

---

### Evidencia 5. Registro Público de Usuarios

- **Nombre sugerido:** `evidencia_05_registro_usuario.png`
- **Requisito que demuestra:** Formulario de registro con validaciones de Formik y Yup, comunicación con `/api/auth/register/` en Django, almacenamiento de contraseña cifrada con hash seguro y posterior inicio de sesión con la cuenta creada.
- **Programa a abrir:** Navegador Web.
- **URL a abrir:** `http://localhost:5173/register`
- **Procedimiento:**
  1. Ve a `http://localhost:5173/register` (o haz clic en *"Regístrate aquí"* desde el Login).
  2. Completa los campos:
     - Nombre: `Estudiante`
     - Apellido: `Prueba`
     - Nombre de Usuario: `estudiante2026`
     - Teléfono: `5551234567`
     - Correo Electrónico: `nuevoestudiante@tienda.com`
     - Contraseña: `Password2026!` (mínimo 8 caracteres)
     - Confirmar Contraseña: `Password2026!`
  3. Haz clic en **Registrarse**.
  4. Observa la notificación verde de Toastify: *"¡Registro exitoso! Ya puedes iniciar sesión con tus credenciales."* y la redirección automática a `/login`.
  5. Inicia sesión con `nuevoestudiante@tienda.com` y `Password2026!` para comprobar que accede correctamente al Dashboard.
  6. Toma la captura del formulario de registro con la notificación de éxito o del nuevo usuario en el Dashboard.
- **Qué debe verse claramente:**
  - El formulario de registro en `http://localhost:5173/register`.
  - La notificación de Toastify confirmando el registro exitoso.
  - Redirección y acceso al sistema con la nueva cuenta.
- **Texto sugerido para colocar debajo de la imagen:** *Figura 5. Proceso de registro público de un nuevo usuario en React conectado al endpoint /api/auth/register/ de Django.*
- **Sección del PDF:** Registro de Usuarios y Gestión de Cuentas.

---

### Evidencia 6. Repositorio de GitHub

- **Nombre sugerido:** `evidencia_06_repositorio_github.png`
- **Requisito que demuestra:** Proyecto completo (backend y frontend) organizado, versionado con Git y publicado en GitHub con `.gitignore` que excluye archivos sensibles y dependencias pesadas (`venv/`, `node_modules/`, `.env`).
- **Programa a abrir:** Navegador Web.
- **URL a abrir:** Tu repositorio en GitHub:
  ```text
  https://github.com/Chatuvaka/django-practica4
  ```
- **Procedimiento:**
  1. Realiza el commit y push de los cambios (siguiendo las instrucciones al final de esta guía).
  2. Abre `https://github.com/Chatuvaka/django-practica4` en tu navegador.
  3. Asegúrate de que se visualicen en la raíz:
     - `products/`
     - `tienda_online/`
     - `users/`
     - `frontend/` (con `src/`, `public/`, `package.json`, etc.)
     - `README.md`
     - `requirements.txt`
     - `.gitignore`
     - `GUIA_EVIDENCIAS_RA2.md`
  4. Verifica que **NO** aparezcan carpetas como `venv/`, `node_modules/` ni archivos `.env`.
  5. Toma la captura de la página principal del repositorio en GitHub.
- **Qué debe verse claramente:**
  - La URL del repositorio en la barra del navegador.
  - La lista de archivos del proyecto con la carpeta `frontend/` y los módulos de Django.
  - La última confirmación (*commit*) con el mensaje de entrega.
- **Texto sugerido para colocar debajo de la imagen:** *Figura 6. Repositorio en GitHub conteniendo la arquitectura completa de la aplicación (backend en Django y frontend en React).*
- **Sección del PDF:** Control de Versiones y Repositorio en GitHub.

---

## 🚀 Pasos para Subir los Cambios a GitHub

Cuando hayas tomado tus capturas y estés listo para publicar:

```bash
# 1. Colocarte en la raíz del proyecto
cd C:\Users\chatu\OneDrive\Desktop\django-project

# 2. Agregar los cambios respetando el .gitignore
git add .

# 3. Crear el commit
git commit -m "feat: integracion completa frontend React, AuthContext, API externa y servicio SOAP Zeep"

# 4. Enviar a GitHub
git push origin master
```

