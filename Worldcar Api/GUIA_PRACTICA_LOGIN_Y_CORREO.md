# Guía práctica de Worldcar API

Guía de referencia desde el inicio del proyecto y de las funciones que agregamos. Incluye una secuencia para construir nuevas funciones y ejemplos de qué pedirle a una IA mientras practicas.

## 1. El proyecto y sus tecnologías

Esta API está hecha con **Node.js, Express, ES Modules, Sequelize y PostgreSQL**. No usa Mongoose.

- **Express** recibe las solicitudes HTTP y conecta rutas con controladores.
- **Sequelize** consulta PostgreSQL usando modelos como `Account` y `Role`.
- **bcrypt** cifra contraseñas y permite compararlas con su hash.
- **jsonwebtoken** firma el token del login.
- **Nodemailer** envía correos.
- **dotenv** carga variables del archivo `.env`.

## 2. Cómo iniciar un proyecto parecido desde cero

1. Instala Node.js y prepara una base de datos PostgreSQL.
2. Crea la carpeta del proyecto y ejecuta:

   ```bash
   npm init -y
   npm install express sequelize pg pg-hstore bcrypt jsonwebtoken nodemailer dotenv
   npm install --save-dev nodemon
   ```

3. En `package.json`, habilita ES Modules con `"type": "module"` y agrega scripts para iniciar la API, por ejemplo `start` y `dev`.
4. Crea una estructura inicial similar a esta:

   ```text
   app.js
   sync.js
   src/
     config/
     controller/
     general/
     models/
     routes/
     seeds/
   ```

5. Configura la conexión a PostgreSQL en `src/config/database.js` usando Sequelize. Este proyecto necesita las variables `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST` y `DB_PORT`.
6. Define modelos en `src/models/`, por ejemplo `Account` y `Role`, y sus relaciones en `src/models/index.js`.
7. En `sync.js`, sincroniza los modelos para desarrollo. En este proyecto se usa `npm run db:sync`; evita `sync({ alter: true })` en producción y usa migraciones para cambios de esquema productivos.
8. Crea `app.js`: configura `express.json()`, monta los routers y verifica la conexión a la base de datos antes de escuchar en el puerto configurado por `APP_PORT`.
9. Ejecuta `npm run dev` y comprueba `GET http://localhost:3000/health`.

En este repositorio ya existen estos pasos y scripts. Para instalar sus dependencias al descargarlo, ejecuta `npm install`.

## 3. Variables de entorno

El archivo `.env` contiene configuración privada y está excluido del repositorio. No compartas sus valores ni los pegues en una conversación. Las variables que usa el proyecto son:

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

`EMAIL_SERVICE` es opcional; si se omite, el envío usa Gmail. Para el login, `JWT_SECRET` debe tener un valor privado. No incluyas contraseñas o secretos reales en documentación, ejemplos, capturas ni commits.

## 4. Estructura actual de la API

- [app.js](./app.js): inicializa Express y monta los routers.
- [src/config/database.js](./src/config/database.js): configura Sequelize y PostgreSQL.
- [src/config/seed.js](./src/config/seed.js) y [src/seeds/roles.seeds.js](./src/seeds/roles.seeds.js): cargan roles iniciales; el script se ejecuta con `npm run db:seed`.
- [src/models/accounts.models.js](./src/models/accounts.models.js): modelo de cuenta, hash de contraseña y método `comparePassword`.
- [src/models/roles.models.js](./src/models/roles.models.js): modelo de roles.
- `src/controller/`: lógica para validar solicitudes, consultar modelos y construir respuestas.
- `src/routes/`: asigna métodos y paths HTTP a funciones de los controladores.
- [src/general/SendMail.js](./src/general/SendMail.js): función común de envío de correo.

El patrón de una solicitud es:

```text
Postman → app.js → router → controller → modelo/servicio → respuesta HTTP
```

## 5. Funciones agregadas

### Registro y correo de bienvenida

- `POST /api/accounts` registra una cuenta. Requiere `email`, `password`, `username`, `person` como objeto y `roleId` existente.
- El modelo guarda el hash de la contraseña usando `bcrypt`.
- [src/config/welcome-email.template.js](./src/config/welcome-email.template.js) crea las versiones HTML y texto del correo con `person.nombre` y `person.apellido`. Escapa los valores insertados en HTML.
- El controlador de cuentas usa la plantilla y llama a `sendEmail`. Si falla el correo, informa `emailSent: false`; la cuenta ya registrada no se elimina.

Ejemplo de registro:

```json
{
  "email": "persona@ejemplo.com",
  "password": "MiPassword123",
  "username": "persona1",
  "person": {
    "nombre": "Ana",
    "apellido": "Pérez"
  },
  "roleId": 1
}
```

Usa un `roleId` que exista; puedes consultarlos con `GET http://localhost:3000/api/roles`. Para que salga el correo, configura `EMAIL_ADMIN` y `EMAIL_ADMIN_PASSWORD`.

### Login por correo

- [src/controller/auth.controller.js](./src/controller/auth.controller.js) recibe **solo** `email` y `password`.
- Busca la cuenta con Sequelize y compara la contraseña con `Account.comparePassword`.
- Firma un JWT con el `id` de la cuenta y expiración de 24 horas.
- Responde con el token y datos básicos de la cuenta, nunca con el hash.
- [src/routes/auth.routes.js](./src/routes/auth.routes.js) declara `POST /login`; [app.js](./app.js) monta el router en `/api/auth`.

Por tanto, el endpoint es `POST http://localhost:3000/api/auth/login`.

### Menú según el rol autenticado

- `GET /api/menu` recibe el JWT en el encabezado `Authorization: Bearer <token>`.
- Verifica la firma y expiración del token, consulta la cuenta por el `id` incluido y obtiene su `roleId`.
- Busca el rol asociado y responde con su menú, por ejemplo `{ "menu": [] }`.
- Responde **401** si el token falta o no es válido y **404** si no existe la cuenta o el rol.

## 6. Probar en Postman

1. Inicia el servidor desde la carpeta del proyecto:

   ```bash
   npm run dev
   ```

2. Crea una solicitud **POST** a `http://localhost:3000/api/auth/login`.
3. Selecciona **Body → raw → JSON** y envía el correo y la contraseña de una cuenta existente:

   ```json
   {
     "email": "persona@ejemplo.com",
     "password": "MiPassword123"
   }
   ```

4. Revisa la respuesta:
   - **200**: login correcto; incluye `token` y `user`.
   - **400**: falta `email` o `password`.
   - **401**: correo o contraseña incorrectos.
   - **500**: error interno; revisa la consola y que `JWT_SECRET` esté configurado.

Para registrar una cuenta, usa **POST** `http://localhost:3000/api/accounts` con el JSON de registro de la sección anterior.

## 7. Pasos para crear una función nueva

Usa esta secuencia para no olvidar ninguna conexión:

1. **Define la necesidad**: qué hace, método y ruta HTTP, datos requeridos y respuestas esperadas.
2. **Inspecciona el código existente**: revisa los modelos, controladores y rutas relacionados. Reutiliza la lógica que ya exista.
3. **Implementa el controlador**: valida los datos antes de consultar la base; responde con códigos adecuados y no expongas contraseñas ni secretos.
4. **Conecta la ruta**: importa la función del controlador en el router y registra el método/path.
5. **Monta el router** en `app.js` si es un router nuevo.
6. **Prueba en Postman** tanto el caso correcto como datos faltantes, inválidos y registros inexistentes.
7. **Verifica** la sintaxis con `node --check .\src\controller\archivo.js` y revisa `git diff` para confirmar que solo cambió lo esperado.

### Ejercicio: consultar una cuenta por ID

Implementa `GET /api/accounts/:id`:

1. Crea una función controladora que valide que `id` sea un entero positivo.
2. Busca la cuenta con `Account.findByPk(id)`.
3. Si no existe, responde **404**. Si existe, excluye `password` de la respuesta.
4. En `src/routes/accounts.routes.js`, conecta `router.get('/:id', ...)` con la función.
5. Prueba `GET http://localhost:3000/api/accounts/1`, un ID inexistente y un ID inválido.

## 8. Qué pedirle a una IA

Para recibir ayuda útil, incluye el objetivo, el stack real, el endpoint esperado y las restricciones. No pegues el contenido del `.env` ni secretos.

### Para aprender antes de editar

```text
Estoy aprendiendo este proyecto. Usa Node.js, Express con ES Modules,
Sequelize y PostgreSQL; no uses Mongoose. Quiero agregar [describe la función].
Primero inspecciona los archivos relacionados y explícame el flujo actual.
No edites todavía. Indícame qué archivos habría que modificar y por qué.
```

### Para implementar una función

```text
Implementa [describe la función] en este proyecto respetando sus patrones actuales.
Stack: Express con ES Modules, Sequelize y PostgreSQL; no uses Mongoose.
Endpoint: [método y ruta].
Entrada: [campos JSON o parámetros].
Resultado esperado: [respuesta y códigos HTTP].
Antes de editar, revisa los modelos, controladores y rutas relacionados.
Haz cambios pequeños, no modifiques archivos ajenos a la función, no incluyas
secretos y explícame cómo probarlo en Postman. Ejecuta una verificación de sintaxis.
```

### Para practicar con pistas en vez de copiar una solución

```text
Quiero practicar [describe la función]. No me des todo el código de inmediato.
Guíame en pasos pequeños: explícame el primer cambio y espera a que lo intente.
Después revisa mi intento, señala errores y dame una pista antes de mostrar
una solución completa. Mantén el stack del proyecto: Express, ES Modules,
Sequelize y PostgreSQL; no uses Mongoose.
```

### Para revisar lo que escribiste

```text
Revisa solamente los cambios de [función/endpoint]. Busca errores de lógica,
validaciones faltantes, respuestas HTTP incorrectas o exposición de datos
privados. No reescribas código que ya funciona. Dime qué pruebas manuales
debo hacer en Postman y ejecuta la verificación más pequeña que corresponda.
```
