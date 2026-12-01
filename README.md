# Tienda Online — Django REST Framework + React + JWT + SOAP

Aplicación Full Stack completa para la gestión de una tienda online. Combina una API REST profesional en Django con autenticación JWT, un servicio web SOAP integrado mediante `zeep`, una base de datos MySQL relacional y una moderna interfaz de usuario en React con Vite, React Router v6, Semantic UI y consumo de APIs de terceros.

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **Python:** 3.11+
- **Framework Web:** Django 5.2.17
- **API Toolkit:** Django REST Framework (DRF) 3.18.1
- **Autenticación:** Django REST Framework SimpleJWT 5.5.1
- **CORS:** django-cors-headers 4.9.0
- **Cliente SOAP:** Zeep 4.3.3
- **Documentación Swagger:** drf-yasg 1.21.18
- **Base de Datos:** MySQL con conector `mysqlclient`

### Frontend
- **Framework / Bundler:** React 18 + Vite 6
- **Enrutamiento:** React Router DOM v6
- **Componentes UI:** Semantic UI React + Semantic UI CSS
- **Formularios y Validaciones:** Formik + Yup
- **Notificaciones:** React Toastify
- **Estilos:** Sass (SCSS)
- **API Externa de Terceros:** Advice Slip API (`https://api.adviceslip.com/advice`)

---

## 📁 Estructura del Proyecto

```text
django-project/
├── products/                   # Aplicación Django de productos y categorías
├── tienda_online/              # Configuración global del proyecto Django
├── users/                      # Modelo de usuario personalizado, auth, SOAP y CRUD
│   ├── soap_service.py         # Cliente SOAP con zeep para CountryInfoService
│   ├── models.py               # Modelo User con email como username y telefono
│   ├── serializers.py          # Serializers: User, UserProfile, RegisterUser
│   ├── views.py                # ViewSets, MeView, RegisterView, SoapViews
│   └── tests.py                # 26 pruebas automatizadas (100% pasando)
├── frontend/                   # Aplicación cliente React + Vite
│   ├── src/
│   │   ├── api/                # user.js, token.js (comunicación HTTP y almacenamiento)
│   │   ├── context/            # AuthContext.jsx (estado global y persistencia)
│   │   ├── hooks/              # useAuth.jsx, useUser.jsx
│   │   ├── layouts/            # AdminLayout.jsx, CommonLayout.jsx, ClientLayout.jsx
│   │   ├── pages/
│   │   │   ├── admin/          # Dashboard.jsx (protegido con widgets)
│   │   │   ├── common/         # Login.jsx, Register.jsx, Error404.jsx
│   │   │   └── client/         # Home.jsx
│   │   ├── routes/             # Navigation.jsx, routes.js
│   │   ├── App.jsx             # Punto de entrada principal con AuthProvider y Toast
│   │   └── App.scss            # Estilos personalizados y overrides
│   ├── package.json
│   └── vite.config.js
├── manage.py
├── requirements.txt            # Dependencias de Python
├── GUIA_EVIDENCIAS_RA2.md      # Guía detallada para las 6 capturas del reporte
└── README.md
```

---

## ⚙️ Configuración y Requisitos Previos

### 1. Base de Datos MySQL

Asegúrate de que el servidor MySQL esté activo y crea la base de datos:

```sql
CREATE DATABASE django_api CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
```

Configuración en `tienda_online/settings.py`:
- **Nombre:** `django_api`
- **Usuario:** `root`
- **Host:** `localhost`
- **Puerto:** `3306`

---

## 🐳 Instalación y Ejecución con Docker (Un solo comando)

El proyecto está completamente orquestado con Docker Compose para levantar **MySQL**, **Django (Backend)** y **React + Vite (Frontend)** sin necesidad de instalar Python, Node.js ni MySQL localmente.

### Archivos de Contenedores
- `Dockerfile`: Imagen del backend Django (Python 3.11 + `default-libmysqlclient-dev` + migraciones automáticas).
- `frontend/Dockerfile`: Imagen del frontend React + Vite escuchando en `0.0.0.0:5173`.
- `docker-compose.yml`: Orquestación de los servicios `db`, `backend` y `frontend` con red privada `tienda_network` y volumen persistente `mysql_data`.
- `.dockerignore` y `frontend/.dockerignore`: Exclusión de archivos temporales y dependencias locales.

### Pasos para Ejecutar con Docker

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Chatuvaka/django-practica4.git
   cd django-project
   ```

2. **Configurar las variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   *(Edita `.env` si deseas cambiar contraseñas de MySQL o claves de Django).*

3. **Construir y levantar todos los contenedores:**
   ```bash
   docker compose up -d --build
   ```

4. **Verificar que los 3 contenedores estén corriendo:**
   ```bash
   docker ps
   ```

5. **Acceder a la aplicación:**
   - **Frontend (React):** http://localhost:5173
   - **Backend (Swagger API):** http://localhost:8000 (y http://localhost:8000/swagger/)

6. **Detener los contenedores conservando los datos (Volumen MySQL):**
   ```bash
   docker compose down
   ```

---

## 🚀 Instalación Manual (Sin Docker)

### 1. Clonar el repositorio

```bash
git clone https://github.com/Chatuvaka/django-practica4.git
cd django-project
```

### 2. Configurar y Ejecutar el Backend (Django)

```bash
# Crear y activar entorno virtual
python -m venv venv
.\venv\Scripts\Activate.ps1  # En Linux/Mac: source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Aplicar migraciones
python manage.py migrate

# Iniciar servidor backend
python manage.py runserver
```
*Backend disponible en:* `http://127.0.0.1:8000/`

### 3. Configurar y Ejecutar el Frontend (React)

En una nueva terminal:

```bash
cd frontend

# Crear archivo de entorno si no existe
cp .env.example .env

# Instalar paquetes de npm
npm install

# Iniciar servidor de desarrollo Vite
npm run dev
```
*Frontend disponible en:* `http://localhost:5173/`

---

## 🧪 Pruebas Automatizadas

El backend incluye **26 pruebas automatizadas** que cubren:
- Autenticación JWT con correo y contraseña.
- Emisión y renovación de tokens.
- Consulta de datos personales en `/api/auth/me/`.
- CRUD administrativo de usuarios con control de permisos.
- Registro público de usuarios (`/api/auth/register/`).
- Consumo del servicio web SOAP (`/api/soap/country/<code>/` y `/api/soap/countries/`).
- Verificación de cabeceras CORS.
- Catálogo de productos y categorías.

Ejecutar las pruebas con:

```bash
python manage.py test
```

---

## 📌 Endpoints Principales de la API

### 📄 Documentación Interactiva
- `GET /swagger/` — Documentación Swagger UI interactiva (`Bearer <token>`).
- `GET /redoc/` — Documentación técnica ReDoc.

### 🔐 Autenticación y Cuentas
- `POST /api/auth/token/` o `POST /api/token/` — Login con email y contraseña, devuelve JWT.
- `POST /api/auth/token/refresh/` — Renovar access token.
- `POST /api/auth/register/` — Registro público de nuevas cuentas con hash seguro.
- `GET /api/auth/me/` — Datos personales del usuario autenticado (requiere JWT).

### 🌐 Servicio Web SOAP (Zeep)
- `GET /api/soap/country/<code>/` — Consulta detallada de país (capital, código de teléfono, moneda, bandera) consumiendo el WSDL externo de `CountryInfoService`.
- `GET /api/soap/countries/` — Listado de países consultados mediante SOAP.

### 👥 Administración de Usuarios (Solo Staff / Admin)
- `GET, POST /api/users/` — Listar y crear usuarios.
- `GET, PUT, PATCH, DELETE /api/users/<id>/` — Administrar usuario específico.

### 📦 Catálogo de Productos y Categorías
- `GET, POST /api/categories/`
- `GET, POST /api/products/`
- `GET /api/products/<id>/precio-final/`
