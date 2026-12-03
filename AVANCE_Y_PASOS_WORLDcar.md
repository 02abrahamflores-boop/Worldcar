# Avance y guía del frontend de Worldcar

Documento actualizado el 2 de diciembre de 2026.

## 1. Resumen general

Worldcar es una aplicación dividida en dos partes:

- **Worldcar-front:** interfaz web realizada con React, Vite y React Router.
- **Worldcar Api:** API realizada con Node.js, Express, Sequelize y PostgreSQL.

Hasta este momento existe una API funcional con registro de cuentas, listado, actualización, activación, eliminación y login por correo. El frontend cuenta con una pantalla de inicio de sesión conectada al endpoint de autenticación.

## 2. Tecnologías utilizadas

### API

- Node.js con ES Modules.
- Express 5.
- PostgreSQL.
- Sequelize.
- bcrypt para cifrar contraseñas.
- JSON Web Token para autenticación.
- Nodemailer para enviar correos.
- dotenv para variables de entorno.
- CORS.

### Frontend

- React 19.
- React DOM.
- React Router DOM.
- Vite.
- Axios.
- Express para servir el build de producción.
- CSS sin librerías adicionales.

## 3. Progreso realizado

### Paso 1: Inicialización del proyecto

Se creó la estructura inicial de la API y del frontend.

En la API se definió:

- Scripts de desarrollo y producción.
- Uso de ES Modules mediante `"type": "module"`.
- Carpeta de configuración.
- Carpeta de controladores.
- Carpeta de modelos.
- Carpeta de rutas.
- Carpeta de semillas.

En el frontend se creó un proyecto basado en React y Vite.

### Paso 2: Configuración de PostgreSQL

Se creó la configuración de Sequelize en `Worldcar Api/src/config/database.js`.

La conexión depende de las variables:

- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DB_HOST`
- `DB_PORT`

Antes de iniciar el servidor, la API valida que estas variables existan y que el puerto sea válido.

### Paso 3: Creación de roles

Se creó el modelo `Role` y semillas para cargar roles iniciales.

Los scripts disponibles son:

- `npm run db:seed`: crea o carga los roles configurados.
- `npm run db:undo`: deshace la carga de roles.
- `npm run db:sync`: sincroniza los modelos con la base de datos.

La relación actual indica que una cuenta pertenece a un rol y que un rol puede tener muchas cuentas.

### Paso 4: Creación del modelo Account

Se creó el modelo `Account` con los siguientes datos:

- `id`
- `email`
- `password`
- `username`
- `person`
- `roleId`
- `isActived`

La contraseña se cifra automáticamente con bcrypt antes de crear o actualizar una cuenta.

También se agregó un método `comparePassword` para comparar una contraseña escrita por el usuario con el hash almacenado.

### Paso 5: API de cuentas

Se implementó el controlador de cuentas y se montaron las siguientes rutas:

- `POST /api/accounts`: registra una cuenta.
- `GET /api/accounts`: obtiene todas las cuentas.
- `PUT /api/accounts/:id`: actualiza una cuenta.
- `PATCH /api/accounts/:id/activate`: activa una cuenta.
- `DELETE /api/accounts/:id`: elimina una cuenta.

Al registrar una cuenta se valida que tenga:

- Un correo válido.
- Una contraseña.
- Un username de máximo 15 caracteres.
- Un objeto `person`.
- Un `roleId` existente.

Las respuestas públicas excluyen la contraseña.

### Paso 6: Correo de bienvenida

Se agregó el envío de correo al registrar una cuenta.

El correo contiene:

- Nombre y apellido obtenidos de `person`.
- Versión HTML.
- Versión textual.
- Información de bienvenida.

Si el correo no puede enviarse, la cuenta puede quedar registrada y la API informa `emailSent: false`.

### Paso 7: Implementación del login

Se creó el controlador de autenticación.

El flujo del login es:

1. Recibir `email` y `password`.
2. Validar que ambos estén presentes.
3. Buscar la cuenta por correo.
4. Comparar la contraseña con el hash almacenado.
5. Generar un JWT firmado con `JWT_SECRET`.
6. Configurar una expiración de 24 horas.
7. Devolver el token y los datos básicos del usuario.

El endpoint configurado es:

```text
POST /api/auth/login
```

Este router se monta dentro de `app.js` bajo `/api/auth`.

### Paso 8: Inicialización de la API

`app.js` configura:

- Carga de variables de entorno.
- Express.
- CORS.
- Lectura de JSON.
- Routers de cuentas, autenticación y roles.
- Endpoint de salud `GET /health`.
- Validación del puerto.
- Conexión a PostgreSQL antes de iniciar el servidor.

### Paso 9: Interfaz de inicio de sesión

Se creó la vista `src/views/login.jsx`.

La pantalla contiene:

- Campo de correo electrónico.
- Campo de contraseña.
- Validación básica del navegador.
- Estado de carga.
- Mensajes de error.
- Mensaje de éxito.
- Botón deshabilitado mientras se procesa el inicio de sesión.
- Diseño adaptable para pantallas pequeñas.

### Paso 10: Rutas del frontend

Se creó `AppRoutes.jsx` con dos rutas que muestran el login:

- `/`
- `/login`

React Router se inicia desde `src/main.jsx`.

### Paso 11: Comunicación con la API

Se creó `src/config/axios.js` con una instancia de Axios.

Esta instancia usa `API_URL`, cargada por Vite desde las variables de entorno.

`src/services/auth.service.js` contiene la función `login`, que envía una solicitud:

```text
POST api/auth/login
```

El frontend lee el correo y la contraseña del formulario, llama a la función `login` y guarda el token recibido en `localStorage` con el nombre `token`.

### Paso 12: Diseño visual

Se agregó el archivo `public/login.css` con:

- Fondo general.
- Tarjeta de inicio de sesión.
- Campos de entrada.
- Estados de foco.
- Botón principal.
- Mensajes de éxito y error.
- Diseño responsivo.

El archivo se enlaza desde `index.html`.

### Paso 13: Ejecución y entrega

El frontend puede ejecutarse en modo desarrollo con:

```bash
npm run dev
```

Puede generar el build con:

```bash
npm run build
```

Después puede servirse con:

```bash
npm start
```

El servidor de Express definido en `server.js` sirve la carpeta `dist` y devuelve `index.html` para las rutas del SPA.

## 4. Flujo completo actual

```text
Usuario
  ↓
Formulario de login
  ↓
Login.jsx obtiene email y password
  ↓
auth.service.js llama a axios
  ↓
POST /api/auth/login
  ↓
auth.controller.js busca la cuenta
  ↓
Se compara la contraseña con bcrypt
  ↓
Si es correcta, se firma un JWT
  ↓
La API devuelve token y datos del usuario
  ↓
El frontend guarda el token en localStorage
  ↓
Se muestra un mensaje de sesión iniciada
```

## 5. Estado de Git observado

Al momento de documentar el proyecto:

- El directorio `Worldcar-front` aparece como contenido nuevo o pendiente de incorporación al seguimiento.
- La API tiene cambios sin confirmar en configuraciones, controladores y dependencias.
- Existe una guía adicional en `Worldcar Api/GUIA_PRACTICA_LOGIN_Y_CORREO.md`.

Antes de subir cambios debe revisarse el estado exacto con:

```bash
git status
git diff
```

No se deben subir archivos `.env`, secretos, contraseñas, tokens ni carpetas de dependencias.

## 6. Archivos principales

### API

- `Worldcar Api/app.js`: arranque y montaje de rutas.
- `Worldcar Api/src/config/database.js`: conexión PostgreSQL.
- `Worldcar Api/src/models/accounts.models.js`: modelo de cuentas.
- `Worldcar Api/src/models/roles.models.js`: modelo de roles.
- `Worldcar Api/src/models/index.js`: relaciones entre modelos.
- `Worldcar Api/src/controller/accounts.controller.js`: registro y administración de cuentas.
- `Worldcar Api/src/controller/auth.controller.js`: autenticación.
- `Worldcar Api/src/routes/accounts.routes.js`: rutas de cuentas.
- `Worldcar Api/src/routes/auth.routes.js`: ruta de login.
- `Worldcar Api/src/general/SendMail.js`: envío de correos.
- `Worldcar Api/GUIA_PRACTICA_LOGIN_Y_CORREO.md`: guía práctica existente.

### Frontend

- `Worldcar-front/src/main.jsx`: punto de entrada de React.
- `Worldcar-front/src/routes/AppRoutes.jsx`: rutas de la aplicación.
- `Worldcar-front/src/views/login.jsx`: pantalla de inicio de sesión.
- `Worldcar-front/src/services/auth.service.js`: llamada al login.
- `Worldcar-front/src/config/axios.js`: configuración de Axios.
- `Worldcar-front/public/login.css`: estilos.
- `Worldcar-front/server.js`: servidor de producción.
- `Worldcar-front/vite.config.js`: configuración de Vite y API_URL.

## 7. Próximos pasos recomendados

1. Probar el endpoint de registro con Postman.
2. Probar el envío de correo de bienvenida.
3. Probar el login válido e inválido.
4. Confirmar que `JWT_SECRET`, las variables de PostgreSQL y las variables de correo están configuradas localmente.
5. Configurar `API_URL` en el entorno del frontend.
6. Revisar que el frontend pueda llegar a la API sin errores de CORS.
7. Agregar rutas protegidas según el rol.
8. Crear una página posterior al login.
9. Agregar validación al leer el token almacenado.
10. Mejorar el cierre de sesión.
11. Agregar pruebas automáticas para cuentas y autenticación.
12. Preparar migraciones de Sequelize para cambios futuros de base de datos.

## 8. Cómo continuar usando el proyecto

### Iniciar la API

```bash
cd "C:\Users\USUARIO\OneDrive\Desktop\Worldcar\Worldcar Api"
npm install
npm run dev
```

### Iniciar el frontend

```bash
cd "C:\Users\USUARIO\OneDrive\Desktop\Worldcar\Worldcar-front"
npm install
npm run dev
```

### Ejemplo de prueba del login

Endpoint:

```text
POST http://localhost:3000/api/auth/login
```

Contenido JSON:

```json
{
  "email": "persona@ejemplo.com",
  "password": "MiPassword123"
}
```

Una respuesta exitosa debe incluir un token JWT y los datos básicos del usuario.
