# Proyecto Orquestado con Docker

**Materia:** Desarrollo Web Integral  
**Materia:** Jose Patiño  
**Alumno:** Rodolfo Lopez  
**Fecha:** 27/Nov/2026  

---

## 1. Enlace al Repositorio de GitHub

🔗 **[https://github.com/Chatuvaka/django-practica4](https://github.com/Chatuvaka/django-practica4)**

El repositorio incluye:
- `Dockerfile` (Backend Django con Python 3.11 y `default-libmysqlclient-dev`).
- `frontend/Dockerfile` (Frontend React + Vite configurado en `0.0.0.0:5173`).
- `docker-compose.yml` (Orquestación de `db`, `backend` y `frontend`, red interna y volumen persistente `mysql_data`).
- `.dockerignore` y `frontend/.dockerignore` (Exclusión de `venv/`, `node_modules/`, `__pycache__/`, `.env`, etc.).
- `.env.example` (Plantilla de variables de entorno sin exponer secretos reales).
- `README.md` (Documentación e instrucciones completas de instalación con Docker).

---

## 2. Captura 1 — Contenedores corriendo (`docker ps`)

Se muestra la terminal ejecutando `docker ps` con los tres contenedores (`tienda_frontend`, `tienda_backend` y `tienda_mysql`) en estado `Up` y saludables (`healthy`).

![Captura 1 - Contenedores corriendo](capturas_docker/captura_1_docker_ps.png)

---

## 3. Captura 2 — El Frontend (`http://localhost:5173`)

Navegador web accediendo a la aplicación React + Vite desplegada en el contenedor `tienda_frontend` en `http://localhost:5173`.

![Captura 2 - Frontend en http://localhost:5173](capturas_docker/captura_2_frontend.png)

---

## 4. Captura 3 — El Backend (`http://localhost:8000`)

Navegador web mostrando la documentación interactiva de la API de Django (Swagger UI) corriendo dentro del contenedor `tienda_backend` en `http://localhost:8000`.

![Captura 3 - Backend Swagger en http://localhost:8000](capturas_docker/captura_3_backend_swagger.png)

---

## 5. Captura 4 — Prueba de Persistencia de Datos

### 5.1 Registro de un nuevo usuario en la aplicación
Se registró el usuario **Rodolfo Lopez** (`rodolfo.lopez@tienda.com`) desde la interfaz web en `/register`.

![Captura 4a - Registro de usuario](capturas_docker/captura_4a_registro.png)

### 5.2 Reinicio completo de contenedores (`docker compose down` y `docker compose up`)
Se detuvieron y eliminaron los contenedores mediante `docker compose down`, se volvieron a levantar con `docker compose up -d` y se consultó la tabla `users_user` dentro de `tienda_mysql`, comprobando que el registro permanece intacto gracias al volumen `mysql_data`.

![Captura 4b - Persistencia en terminal y MySQL](capturas_docker/captura_4b_persistencia_terminal.png)

### 5.3 Verificación en el Dashboard tras reiniciar contenedores
Tras volver a encender los contenedores, se inició sesión con la cuenta registrada (`rodolfo.lopez@tienda.com`) accediendo al Dashboard con todos sus datos personales recuperados desde la base de datos persistente.

![Captura 4c - Dashboard con usuario persistido](capturas_docker/captura_4c_dashboard_persistente.png)

---

## 6. Conclusión

**¿Qué ventaja tiene usar Docker para levantar un proyecto full stack en lugar de tener que instalar y configurar Python, Node y MySQL por separado en cada computadora?**

Usar Docker permite encapsular todo el entorno de ejecución (versiones exactas de Python, librerías del sistema operativo como `default-libmysqlclient-dev`, Node.js, Vite y MySQL 8.0) dentro de contenedores aislados y reproducibles. Esto elimina por completo el clásico problema de *"en mi máquina sí funciona"*, evita conflictos entre versiones de lenguajes o bases de datos instaladas localmente, protege las credenciales mediante variables de entorno, garantiza la persistencia de los datos con volúmenes dedicados y permite que cualquier desarrollador o evaluador levante toda la arquitectura completa en segundos con un único comando (`docker compose up`).
