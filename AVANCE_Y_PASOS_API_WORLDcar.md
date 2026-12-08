# Avance y pasos del backend de Worldcar

Documento actualizado al 7 de diciembre de 2026.

## Empieza aquí: receta sencilla para reconstruir la API

Esta guía es para volver a crear la API desde el principio y llegar a las funciones que ya tiene Worldcar. No tienes que hacer todo hoy ni aprender todos los nombres técnicos de memoria.

**Regla de oro:** haz una receta a la vez. Prueba que funcione antes de pasar a la siguiente. Conserva la carpeta actual como ejemplo; no la borres mientras aprendes.

### Los ingredientes

- Node.js y npm: sirven para ejecutar JavaScript e instalar herramientas.
- PostgreSQL: guarda las cuentas y los roles.
- VS Code: aquí abrirás y editarás los archivos.
- Postman: sirve para probar la API sin tener lista la página.
- Los datos de conexión de PostgreSQL. No compartas contraseñas ni las subas a Internet.

### El orden de la receta

1. **Preparar la cocina:** crear una carpeta nueva para la API e instalar Express, Sequelize y las herramientas necesarias.
   - **Debe quedar así:** puedes iniciar el servidor con `npm run dev`.
2. **Conectar la despensa:** configurar PostgreSQL y las variables del archivo `.env`.
   - **Debe quedar así:** la API se conecta a la base de datos sin mostrar errores.
3. **Preparar las fichas:** crear las tablas de cuentas y roles, relacionarlas y cargar los roles iniciales.
   - **Debe quedar así:** al sincronizar la base de datos, aparecen las tablas y los roles.
4. **Cocinar las cuentas:** crear y probar las rutas para registrar, consultar, editar, activar, desactivar y eliminar cuentas.
   - **Debe quedar así:** Postman puede probar cada operación y la respuesta nunca muestra la contraseña.
5. **Preparar la llave:** crear el login con correo y contraseña y devolver un token.
   - **Debe quedar así:** Postman recibe un token al iniciar sesión correctamente.
6. **Servir el menú:** usar el token para identificar la cuenta y devolver el menú de su rol.
   - **Debe quedar así:** `GET /api/menu` funciona con el token y no funciona si falta.
7. **Añadir el correo:** enviar el correo de bienvenida al registrar una cuenta.
   - **Debe quedar así:** la cuenta se guarda aunque el servicio de correo falle.
8. **Probar el plato completo:** revisar las rutas y luego conectar la API con la página web.

**Cuando trabajemos en una receta**, te indicaré qué carpeta abrir, qué comando copiar, qué resultado esperar y qué hacer si aparece un error. No ejecutes todos los pasos de una vez.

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

## 2. Historia cronológica: qué fuiste haciendo y qué pediste a la IA

Esta cronología se reconstruyó con los pedidos anteriores y con los archivos que existen ahora. Los textos bajo **Pedido a la IA** resumen lo que solicitaste; algunos mensajes de seguimiento eran correcciones breves, por eso aquí se explica su intención en palabras sencillas.

### 18 de noviembre: iniciar la API y conectarla con la base de datos

1. Pediste configurar y levantar la API usando `APP_PORT`.
2. Después pediste que se iniciara con `npm run dev`. Para eso se usa Nodemon, que reinicia el servidor cuando guardas cambios.
3. Pediste agregar los modelos con Sequelize y sincronizarlos con la base de datos.

**Qué significa:** Express recibe las peticiones; Sequelize traduce las operaciones de JavaScript a consultas de PostgreSQL. `app.js` inicia el servidor y `sync.js` sincroniza los modelos.

**Pedido a la IA, en ese orden:** “Configura y levanta la aplicación de la API y usa APP_PORT”; “que arranque con npm run dev”; “agrega esos modelos, recuerda que es con Sequelize”; “configura ese archivo usando Sequelize para sincronizar los modelos con la base de datos”.

**Archivos que intervienen:** `app.js`, `package.json`, `src/config/database.js`, `src/models/` y `sync.js`.

### 18 y 19 de noviembre: cuentas, correo y roles

4. Pediste un método para enviar correos con Nodemailer y variables de entorno.
5. Aclaraste que `isActived` debía ser booleano (verdadero/falso).
6. Pediste registrar cuentas, listarlas, actualizarlas y activarlas; si el registro funcionaba, debía enviarse un correo.
7. Luego pediste completar el CRUD de cuentas y aclaraste que las rutas debían estar en `routes`, separadas del controlador.
8. Pediste un CRUD para roles, también con activar y desactivar.
9. Pediste el script `db:undo` para deshacer las semillas y corregiste el alcance: crear ese script sin borrar otras cosas.

**Qué significa:** el controlador contiene la lógica (crear, buscar, cambiar o borrar); las rutas asocian cada URL con esa lógica. Una semilla crea datos iniciales, como roles, y `db:undo` permite deshacer esa carga inicial.

**Pedidos a la IA, resumidos en orden:** “Crea un método de send email usando variables de entorno con Nodemailer”; “`isActived` es boolean”; “implementa register con Nodemailer, getList, update y activate”; “crea un CRUD completo para registrar, listar, actualizar y borrar cuentas”; “lo que sea rutas va en la carpeta routes”; “crea un CRUD para role con activar o desactivar”; “crea el script db:undo para deshacer los seeds”; “solo era crear eso, no elimines nada”.

**Archivos que intervienen:** `src/general/SendMail.js`, `src/config/welcome-email.template.js`, `src/controller/accounts.controller.js`, `src/routes/accounts.routes.js`, `src/controller/role.controller.js`, `src/routes/role.route.js` y `src/config/undo-seed.js`.

### 25 de noviembre: probar el registro, preparar el correo y precisar el login

10. Preguntaste qué URL y qué datos poner en Postman para registrar una cuenta, y dónde se veía esa ruta en el código.
11. Pediste una plantilla de bienvenida moderna que usara nombre y apellido.
12. Pediste un login con una especificación inicial que mencionaba Mongoose y email o username; enseguida aclaraste que no querías Mongoose y que el login **no** debía recibir username.

**Qué significa:** se debe usar la tecnología que realmente tiene el proyecto: Sequelize y PostgreSQL. El login actual recibe `email` y `password`; no acepta `username`. Postman sirve para enviar solicitudes de prueba a la API sin tener todavía el formulario del frontend.

**Pedidos a la IA, resumidos en orden:** “Pásame lo que te pide para poner en Postman para registrar un usuario”; “pásame la ruta”; “¿en qué parte se muestra la ruta en el código?”; “crea una plantilla de email de bienvenida con el nombre y apellido”; “haz la función de login… nada de usar Mongoose”; “el método login no debe recibir username”.

**Archivos que intervienen:** `src/routes/accounts.routes.js`, `src/config/welcome-email.template.js`, `src/controller/auth.controller.js` y `src/routes/auth.routes.js`.

### 26 de noviembre: permitir solicitudes desde el frontend

13. Pediste instalar y configurar CORS para que el navegador pudiera enviar solicitudes desde el frontend a la API.

**Qué significa:** CORS es una regla del navegador que controla qué sitios pueden llamar a la API. Actualmente `app.js` configura `cors()`.

**Pedido a la IA:** “Instala y configura CORS para recibir peticiones externas”.

### 3 de diciembre: devolver el menú según la cuenta y su rol

14. Pediste recibir un token, obtener el ID de la cuenta, consultar su rol y devolver el menú correspondiente a ese rol.
15. Después preguntaste la ruta para probarlo en Postman.

**Qué significa:** después del login, el token identifica la cuenta. La API busca el rol relacionado y responde con el menú que está guardado para ese rol. La ruta es `GET /api/menu` y requiere `Authorization: Bearer <token>`.

**Pedidos a la IA, resumidos en orden:** “Recibir un token, obtener el ID del usuario, consultar la cuenta y el rol y retornar el menú”; “pásame la ruta para probarla en Postman”.

**Archivos que intervienen:** `src/controller/menu.controller.js`, `src/routes/menu.routes.js`, `src/models/index.js` y `app.js`.

### 7 de diciembre: completar y validar las operaciones de cuentas

16. El trabajo más reciente del backend completó el soporte de cuentas que necesita la pantalla de administración: crear, listar, editar, activar, desactivar y eliminar, además de validar los datos y no devolver la contraseña.
17. En esa misma etapa pediste separar la explicación en dos documentos, guardarlos fuera de las carpetas de los proyectos y quitar las guías anteriores que se repetían. Por eso esta guía y la del frontend quedaron en la carpeta principal.

**Qué significa:** el frontend puede llamar a cada operación y mostrar el resultado, pero la API sigue siendo quien valida y guarda los datos.

**Archivos que intervienen:** `src/controller/accounts.controller.js` y `src/routes/accounts.routes.js`. Las guías actuales son `AVANCE_Y_PASOS_API_WORLDcar.md` y `AVANCE_Y_PASOS_FRONT_WORLDcar.md`; sustituyen la guía general y la guía de login/correo que estaban duplicadas.

## 3. Resumen técnico para ubicarte

La siguiente guía resume las funciones que ya existen. Léela junto con la cronología de arriba: esta sección explica las partes; no pretende ser una lista exacta de cada pedido.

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

## 4. Archivos principales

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

## 5. Variables de entorno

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

## 6. Inicio y pruebas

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

## 7. Próximos pasos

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
