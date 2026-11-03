# REPORTE DE PRÁCTICA ACADÉMICA — RA2

---

## 1. PORTADA

| **Institución / Carrera:** | Ingeniería en Desarrollo y Gestión de Software / Desarrollo Web Integral |
|:---|:---|
| **Asignatura:** | Desarrollo Web Integral (DWI) — RA2 |
| **Proyecto:** | Tienda Online — Arquitectura Full Stack con Django REST, React, JWT y SOAP |
| **Docente / Asesor:** | Javier Velázquez Villelas |
| **Estudiante:** | [Tu Nombre Completo Aquí] |
| **Matrícula:** | [Tu Matrícula Aquí] |
| **Fecha de Entrega:** | 03 de Noviembre de 2026 |
| **Repositorio GitHub:** | https://github.com/Chatuvaka/django-practica4 |

---

## 2. INTRODUCCIÓN

En el desarrollo de software empresarial contemporáneo, la arquitectura desacoplada (*Headless*) que separa el backend del frontend representa el estándar de la industria para garantizar alta escalabilidad, mantenibilidad y seguridad. 

El presente proyecto académico integra un ecosistema completo donde un backend robusto basado en **Django** y **Django REST Framework** expone una API REST con persistencia en **MySQL**, asegurada mediante tokens **JWT (JSON Web Tokens)** y enriquecida con capacidades de interoperabilidad empresarial mediante el consumo de un servicio web **SOAP** a través de la librería `zeep`. Por su parte, la interfaz de usuario se desarrolló como una **Single Page Application (SPA)** en **React** construida con **Vite**, gestionando el estado global de sesión mediante **Context API** y consumiendo tanto servicios propios como APIs REST públicas de terceros.

---

## 3. OBJETIVO DE LA PRÁCTICA

Construir e integrar una solución web Full Stack funcional y segura que implemente:
1. Autenticación y autorización basada en tokens JWT con persistencia de sesión en el cliente.
2. Protección de rutas privadas y layouts diferenciados utilizando React Router DOM v6.
3. Consumo e integración de una API REST externa pública mediante `fetch()`.
4. Desarrollo y consumo de un servicio web propio en Django que actúe como cliente de un servicio SOAP externo mediante protocolo WSDL.
5. Formularios reactivos validados con Formik y Yup para login y registro de nuevos usuarios.
6. Suite integral de pruebas automatizadas que valide el 100% de la funcionalidad implementada.

---

## 4. TECNOLOGÍAS UTILIZADAS

### Backend
- **Python 3.11.3**
- **Django 5.2.17**
- **Django REST Framework 3.18.1**
- **Django REST Framework SimpleJWT 5.5.1**
- **Zeep 4.3.3** (Cliente SOAP)
- **Django CORS Headers 4.9.0**
- **drf-yasg 1.21.18** (Documentación Swagger UI y ReDoc)
- **MySQL Database** con conector nativo `mysqlclient 2.3.0`

### Frontend
- **React 18.3.1**
- **Vite 6**
- **React Router DOM v6.28.0**
- **Semantic UI React 2.1.5** y **Semantic UI CSS 2.5.0**
- **Formik 2.4.6** y **Yup 1.4.0**
- **React Toastify 10.0.6**
- **Sass (SCSS) 1.81.0**

---

## 5. DESARROLLO REALIZADO

El desarrollo se estructuró en tres fases de ingeniería:

1. **Adecuación y Robustecimiento del Backend:**
   - Incorporación del middleware de CORS (`django-cors-headers`) para permitir la comunicación bidireccional entre `http://localhost:5173` y `http://127.0.0.1:8000`.
   - Implementación del endpoint público `/api/auth/register/` con hashing criptográfico seguro de contraseñas (`PBKDF2-SHA256`) y validación estricta de formato y duplicidad de correo.
   - Creación del módulo `users/soap_service.py` que implementa un cliente SOAP con `zeep` para consultar el servicio web `CountryInfoService` (WSDL).
   - Creación de 26 pruebas unitarias y de integración que verifican productos, categorías, CRUD administrativo, JWT, registro público y consumo SOAP.

2. **Construcción de la SPA en React:**
   - Inicialización modular con Vite y diseño estilizado con Semantic UI React y SCSS personalizado.
   - Configuración de layouts (`CommonLayout`, `AdminLayout`, `ClientLayout`) con guardas de navegación.
   - Pantalla de inicio de sesión con feedback visual y registro de respuesta en consola para auditoría.
   - Pantalla de registro de usuarios conectada directamente al backend.

3. **Consumo de APIs e Integración en Dashboard:**
   - Creación de un widget en el Dashboard que consume `https://api.adviceslip.com/advice` mediante `fetch()`, gestionando estados de carga y error con botón de refresco.
   - Creación de un widget interactivo que consulta el endpoint SOAP de Django para múltiples países (`MX`, `ES`, `US`, `CO`, `AR`).

---

## 6. DESCRIPCIÓN DE LA AUTENTICACIÓN JWT

El flujo de autenticación implementado funciona de la siguiente manera:
1. El usuario envía su correo y contraseña en formato JSON al endpoint `POST /api/auth/token/`.
2. Django verifica las credenciales en la base de datos MySQL comparando el hash de la contraseña mediante `check_password()`.
3. Si son válidas, SimpleJWT emite un par de tokens criptográficos:
   - **`access_token`:** Token de corta duración (60 minutos) firmado con clave secreta que viaja en el encabezado HTTP: `Authorization: Bearer <token>`.
   - **`refresh_token`:** Token de larga duración (24 horas) utilizado para renovar el token de acceso sin solicitar credenciales nuevamente.
4. Con el token de acceso, el frontend realiza una petición inmediata a `GET /api/auth/me/` para recuperar los datos personales del usuario activo sin exponer campos confidenciales.

---

## 7. DESCRIPCIÓN DEL AUTHCONTEXT

El archivo `AuthContext.jsx` actúa como la fuente única de la verdad (*Single Source of Truth*) para el estado de autenticación en React:
- **Estado `auth`:** Almacena el objeto `{ token, me }` cuando hay sesión activa, o `null` si el usuario no ha iniciado sesión.
- **Persistencia en `localStorage`:** Al recargar la página, un `useEffect` lee la clave `token` del almacenamiento local y ejecuta automáticamente la consulta a `getMeApi(token)`.
- **Cierre controlado de sesión:** Si el token expira o el backend devuelve `401 Unauthorized`, la función `logout()` limpia el almacenamiento y restablece el estado para redirigir al login sin bloqueos.
- **Custom Hooks:** Se crearon los hooks reutilizables `useAuth` y `useUser` para consumir el contexto en cualquier componente de manera limpia y sin prop-drilling.

---

## 8. INTEGRACIÓN DE LA API DE TERCEROS

En el Dashboard se integró un widget de consumo a la API REST pública gratuita **Advice Slip** (`https://api.adviceslip.com/advice`).
- **Implementación:** Se utiliza la función nativa `fetch()` con un parámetro de marca de tiempo (`timestamp`) para evitar la caché del navegador.
- **Resiliencia:** Dispone de un estado de carga (`loadingAdvice`) con placeholders animados de Semantic UI y captura de excepciones (`try/catch`) para evitar que fallos externos congelen la aplicación.
- **Interactividad:** Cuenta con un botón que permite solicitar un nuevo consejo en tiempo real.

---

## 9. IMPLEMENTACIÓN Y CONSUMO DEL SERVICIO SOAP

A diferencia de las APIs REST basadas en JSON, los **Web Services SOAP** emplean XML y se definen formalmente mediante un contrato **WSDL** (*Web Services Description Language*).
- **Servicio consumido:** `http://webservices.oorsprong.org/websamples.countryinfo/CountryInfoService.wso?WSDL` (CountryInfoService).
- **Cliente Zeep en Django:** En el backend se implementó `get_country_info_soap(country_code)` que inicializa el cliente `zeep.Client(WSDL_URL)` e invoca la operación `FullCountryInfo(code)`.
- **Transformación:** Django procesa el objeto SOAP devuelto y lo serializa a un diccionario JSON limpio (`iso_code`, `name`, `capital`, `phone_code`, `currency`, `flag_url`).
- **Endpoint expuesto:** `GET /api/soap/country/<code>/`, consumible tanto directamente como a través del Dashboard de React.

---

## 10. REPORTE DE EVIDENCIAS Y CAPTURAS

A continuación se presentan las 6 capturas de pantalla obtenidas en vivo que demuestran el funcionamiento y cumplimiento de cada requisito de la práctica:

### Evidencia 1. Login funcionando y Token en Consola

![Evidencia 1 - Login y Token en Consola](capturas/evidencia_01_login_token_consola.png)

> **Figura 1.** Formulario de inicio de sesión en React comunicándose con Django REST Framework y mostrando la recepción del token JWT en la consola del navegador.

---

### Evidencia 2. Dashboard Protegido

![Evidencia 2 - Dashboard Protegido](capturas/evidencia_02_dashboard_protegido.png)

> **Figura 2.** Vista del Dashboard protegido con la información del usuario autenticado obtenida mediante el endpoint /api/auth/me/ y resguardada por el AuthContext.

---

### Evidencia 3. API de Terceros en el Dashboard

![Evidencia 3 - API de Terceros](capturas/evidencia_03_api_terceros_widget.png)

> **Figura 3.** Integración interactiva de la API REST externa Advice Slip mediante fetch(), permitiendo consultar consejos motivacionales dinámicos en el Dashboard.

---

### Evidencia 4. Consumo de Web Service SOAP desde Django

![Evidencia 4 - Consumo SOAP Django](capturas/evidencia_04_servicio_soap_django.png)

> **Figura 4.** Endpoint de Django consumiendo el servicio web SOAP externo CountryInfoService mediante la librería Zeep y entregando la respuesta en formato JSON.

---

### Evidencia 5. Registro Público de Usuarios

![Evidencia 5 - Registro de Usuario](capturas/evidencia_05_registro_usuario.png)

> **Figura 5.** Proceso de registro público de un nuevo usuario en React conectado al endpoint /api/auth/register/ de Django.

---

### Evidencia 6. Repositorio en GitHub

![Evidencia 6 - Repositorio GitHub](capturas/evidencia_06_repositorio_github.png)

> **Figura 6.** Repositorio en GitHub conteniendo la arquitectura completa de la aplicación (backend en Django y frontend en React).

---

## 11. ENLACE AL REPOSITORIO DE GITHUB

El código fuente completo de la práctica se encuentra alojado y disponible en:

🔗 **[https://github.com/Chatuvaka/django-practica4](https://github.com/Chatuvaka/django-practica4)**

---

## 12. CONCLUSIÓN

La realización de esta práctica permitió consolidar los conocimientos clave para la arquitectura de aplicaciones web modernas de nivel empresarial. Se demostró la eficacia de desacoplar los servicios mediante APIs REST en Django protegidas por JWT, al tiempo que se brindó una experiencia de usuario fluida y reactiva con React y Vite.

Asimismo, la integración del cliente SOAP con Zeep evidenció cómo los frameworks web modernos son capaces de interoperar con sistemas heredados o servicios corporativos basados en WSDL/XML, transformando sus datos para ponerlos a disposición de interfaces web enriquecidas. La consecución de 26 pruebas automatizadas aprobadas certifica la fiabilidad, seguridad y calidad de la solución implementada.

