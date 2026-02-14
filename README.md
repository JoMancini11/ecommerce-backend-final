# 🛒 Ecommerce Backend - Entrega Final
# Alumno: Jose Luis Mancini Navarro

Este proyecto es una aplicación de comercio electrónico robusta, construida con **Node.js**, **Express** y **MongoDB**, siguiendo los estándares de arquitectura profesional (Capas, DAO, Repository y DTO).

## 🚀 Funcionalidades y Consignas Cumplidas

### 1. Autenticación y Seguridad (Consigna 1)
* **JWT & Cookies:** Sistema de login seguro mediante JSON Web Tokens almacenados en cookies para la persistencia de la sesión.
* **Estrategia 'Current':** Ruta protegida que identifica al usuario logueado extrayendo la información del token.
* **Patrón DTO (Data Transfer Object):** Implementado para filtrar datos sensibles. Al consultar el perfil del usuario, la contraseña y otros datos internos son omitidos antes de enviar la respuesta al cliente.

### 2. Arquitectura y Lógica de Negocio (Consigna 2)
* **Arquitectura por Capas:** Separación total de responsabilidades entre Rutas, Controladores, Repositorios, DTOs y DAOs.
* **Sistema de Mailing:** Configuración de **Nodemailer** con Gmail para el envío de correos de recuperación de contraseña con tokens de expiración.
* **Gestión de Tickets:** El proceso de compra (`/purchase`) valida la sesión y genera un ticket único utilizando la librería `uuid`, registrando fecha, monto total y el email del comprador.
* **Mocking:** Ruta `/mockingproducts` que genera 100 productos de prueba de forma dinámica para testing.
* **Autorización:** Middleware de roles para restringir acceso a funciones de administrador o de usuario.

## 🛠️ Instalación y Uso

1. **Instalar dependencias:**
   ```bash
   npm install
Configurar variables de entorno:
Es necesario contar con un archivo .env (ignorado por git) con las credenciales de MongoDB y la clave de aplicación de Gmail.

Ejecución:

Bash
npm run dev
🧪 Rutas para Pruebas (Postman)
Registro: POST /api/sessions/register

Login: POST /api/sessions/login

Perfil (DTO Test): GET /api/sessions/current

Finalizar Compra: POST /api/carts/:cid/purchase

Generación de Mocking: GET /mockingproducts