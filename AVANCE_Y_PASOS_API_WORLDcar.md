# Avance y pasos del backend de Worldcar

Documento actualizado al 7 de diciembre de 2026.

## 1. Qué lleva construido el backend

Worldcar API es un backend hecho con Node.js, Express, ES Modules, Sequelize y PostgreSQL.

Ya incluye:

- Inicio de la API y comprobación de salud.
- Conexión a PostgreSQL.
- Modelos de cuentas y roles.
- Relaciones entre cuentas y roles.
- Registro, consulta, edición, activación, desactivación y eliminación de cuentas.
- Login con correo y contraseña.
- Generación de JWT.
- Menú dinámico según el rol.
- CRUD y estado activo de roles.
- Semillas de roles.
- Envío de correo de bienvenida.

## 2. Secuencia seguida para construirlo

### Paso 1: Crear el proyecto

Se creó la carpeta de la API con npm y se configuraron ES Modules y scripts.

```bash
npm init -y
npm install express sequelize pg pg-hstore bcrypt jsonwebtoken nodemailer dotenv cors
npm install --save-dev nodemon
```

En `package.json` se agregó `"type": "module"` y scripts como `dev`, `start`, `db:seed`, `db:undo` y `db:sync`.

**Qué pedirle a la IA aquí:**

- Cómo organizar una API de Express con ES Modules.
- Qué dependencias necesito y cómo instalararlas.
- Cómo crear scripts de desarrollo y base de datos.
- Cómo evitar mezclar sintaxis CommonJS y ES Modules.

### Paso 2: Configurar PostgreSQL

Se creó `src/config/database.js` con Sequelize y las variables:

- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DB_HOST`
- `DB_PORT`

`app.js` valida `APP_PORT` antes de iniciar el servidor.

**Qué pedirle a la IA:**

- Crear una configuración segura de Sequelize para PostgreSQL.
- Validar variables de entorno.
- Explicar cuándo usar migraciones, sincronización y `alter`.

### Paso 3: Crear modelos y relaciones

Se creó el modelo `Account` con:

- `id`
- `email`
- `password`
- `username`
- `person`
- `roleId`
- `isActived`

La contraseña se cifra con bcrypt en los hooks `beforeCreate` y `beforeUpdate`. `comparePassword` permite comparar una contraseña con el hash.

Se creó el modelo `Role` y la relación:

```text
Role 1 -------- N Account
```

**Qué pedirle a la IA:**

- Generar un modelo Sequelize con validaciones y hooks.
- Añadir el método para comparar contraseñas.
- Crear relaciones sin exponer la contraseña.

### Paso 4: Crear semillas y sincronización

Los roles iniciales son `Admin`, `vendedor` y `cliente`.

Scripts disponibles:

```bash
npm run db:sync
npm run db:seed
npm run db:undo
npm run dev
```

**Qué pedirle a la IA:**

- Crear semillas idempotentes con `findOrCreate`.
- Evitar que se dupliquen datos al ejecutar una semilla varias veces.
- Explicar cuándo sincronizar tablas y cuándo usar migraciones.

### Paso 5: Crear rutas y controladores de cuentas

Se implementaron estas rutas:

| Método | Ruta | Acción |
| --- | --- | --- |
| POST | `/api/accounts` | Registrar |
| GET | `/api/accounts` | Consultar todas |
| PUT | `/api/accounts/:id` | Actualizar |
| PATCH | `/api/accounts/:id/activate` | Activar |
| PATCH | `/api/accounts/:id/deactivate` | Desactivar |
| DELETE | `/api/accounts/:id` | Eliminar |

Las respuestas públicas excluyen la contraseña.

El controlador valida:

- Correo válido.
- Contraseña obligatoria al crear.
- Username obligatorio y máximo de 15 caracteres.
- `person` como objeto.
- `roleId` positivo y existente.

**Qué pedirle a la IA:**

- Separar rutas y controladores.
- Validar IDs y campos antes de consultar Sequelize.
- Manejar respuestas 400, 404, 409 y 500.
- Evitar que las respuestas incluyan el hash de la contraseña.

### Paso 6: Crear el login

El endpoint es:

```text
POST /api/auth/login
```

Recibe `email` y `password`, busca la cuenta, compara el hash y firma un JWT válido durante 8 horas con `JWT_SECRET`.

El login devuelve:

- `token`
- `user`
- Datos básicos de la cuenta

**Qué pedirle a la IA:**

- Implementar login sin guardar contraseñas en texto plano.
- Firmar y validar JWT.
- Responder con mensajes seguros.
- Configurar una expiración razonable.

### Paso 7: Crear correo de bienvenida

Al registrar una cuenta se genera una plantilla HTML y texto usando `person.nombre` y `person.apellido`.

Si el correo falla:

- La cuenta ya creada no se elimina.
- La respuesta informa `emailSent: false`.

**Qué pedirle a la IA:**

- Crear una plantilla de correo HTML y texto.
- Escapar valores insertados en HTML.
- Mantener separada la lógica de registro y la lógica de correo.
- Manejar fallos de correo sin deshacer el registro.

### Paso 8: Crear administración de roles

Se creó el CRUD de roles y endpoints para activarlos o desactivarlos:

| Método | Ruta | Acción |
| --- | --- | --- |
| POST | `/api/roles` | Crear |
| GET | `/api/roles` | Consultar |
| PUT | `/api/roles/:id` | Actualizar |
| PATCH | `/api/roles/:id/activate` | Activar |
| PATCH | `/api/roles/:id/deactivate` | Desactivar |
| DELETE | `/api/roles/:id` | Eliminar |

**Qué pedirle a la IA:**

- Agregar validación de nombre, descripción y menú.
- Impedir eliminar un rol que tenga cuentas asociadas.
- Devolver errores claros sin revelar detalles internos.

### Paso 9: Crear el menú dinámico

`GET /api/menu` exige `Authorization: Bearer <token>`.

El flujo es:

1. Validar que exista el token Bearer.
2. Verificar el JWT con `JWT_SECRET`.
3. Obtener la cuenta asociada al `id` del token.
4. Buscar el rol de la cuenta.
5. Devolver `role.menu`.

**Qué pedirle a la IA:**

- Validar cabeceras Authorization.
- Obtener el usuario a partir del JWT.
- Cargar el menú correspondiente al rol.
- Manejar token ausente, inválido o vencido.

## 3. Archivos principales

- `app.js`: configuración de Express y montaje de routers.
- `src/config/database.js`: conexión de Sequelize.
- `src/models/accounts.models.js`: modelo de cuentas.
- `src/models/roles.models.js`: modelo de roles.
- `src/models/index.js`: relaciones.
- `src/controller/accounts.controller.js`: CRUD de cuentas.
- `src/controller/auth.controller.js`: login.
- `src/controller/menu.controller.js`: menú por rol.
- `src/controller/role.controller.js`: CRUD de roles.
- `src/routes/accounts.routes.js`: rutas de cuentas.
- `src/routes/auth.routes.js`: rutas de autenticación.
- `src/routes/menu.routes.js`: ruta del menú.
- `src/routes/role.route.js`: rutas de roles.
- `src/general/SendMail.js`: envío de correo.
- `sync.js`: sincronización de modelos.

## 4. Variables de entorno

```text
APP_PORT=
DB_NAME=
DB_USER=
DB_PASSWORD=
DB_HOST=
DB_PORT=
JWT_SECRET=
EMAIL_ADMIN=
EMAIL_ADMIN_PASSWORD=
EMAIL_SERVICE=
```

No subir `.env`, claves, tokens ni contraseñas reales.

## 5. Inicio y pruebas

```bash
cd "C:\Users\USUARIO\OneDrive\Desktop\Worldcar\Worldcar Api"
npm install
npm run db:sync
npm run db:seed
npm run dev
```

Comprobación:

```text
GET http://localhost:3000/health
POST http://localhost:3000/api/auth/login
GET http://localhost:3000/api/accounts
GET http://localhost:3000/api/roles
GET http://localhost:3000/api/menu
```

`GET /api/menu` requiere el token recibido en el login.

## 6. Próximos pasos

1. Probar todas las rutas de cuentas con Postman.
2. Probar actualización parcial y completa.
3. Probar activación y desactivación.
4. Probar roles asignados y eliminados.
5. Configurar menú real para cada rol.
6. Agregar protección a rutas administrativas.
7. Validar que el usuario esté activo.
8. Agregar migrations.
9. Agregar pruebas automatizadas.
10. Separar validación y servicios si crece el proyecto.
