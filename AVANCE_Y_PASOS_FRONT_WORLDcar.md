# Avance y pasos del frontend de Worldcar

Documento actualizado al 7 de diciembre de 2026.

## 1. Qué lleva construido el frontend

El frontend está hecho con React 19, Vite, React Router, Axios y Material UI.

Ya incluye:

- Inicio de sesión.
- Navegación a dashboard.
- Guardado del JWT en `localStorage`.
- Cierre de sesión.
- Dashboard con layout, sidebar y topbar.
- Menú dinámico cargado desde la API.
- Sidebar adaptable para escritorio y móvil.
- Submenús desplegables.
- Administración visual de cuentas.
- Creación, edición, activación, desactivación y eliminación de cuentas.
- Consumo de roles para llenar el formulario de cuentas.
- Diseño responsivo con CSS propio.

## 2. Secuencia seguida para construirlo

### Paso 1: Crear el proyecto

Se creó un proyecto React con Vite y se agregaron React Router, Axios y Material UI.

Archivos principales:

- `src/main.jsx`
- `src/routes/AppRoutes.jsx`
- `src/views/`
- `src/components/`
- `src/services/`
- `src/config/`

**Qué pedirle a la IA:**

- Crear la estructura base de React y Vite.
- Instalar las dependencias necesarias.
- Organizar rutas, vistas, componentes y servicios.
- Explicar la diferencia entre componentes, vistas y servicios.

### Paso 2: Configurar React Router

`AppRoutes.jsx` declaró las rutas:

| Ruta | Vista |
| --- | --- |
| `/` | Login |
| `/login` | Login |
| `/dashboard` | Dashboard |
| `/config/user` | Administrador de cuentas |
| Cualquier otra | NotFound |

**Qué pedirle a la IA:**

- Crear rutas de React Router.
- Construir una ruta 404.
- Distinguir navegación con anclas y navegación del SPA.
- Evitar recarga completa para cambiar de pantalla.

### Paso 3: Conectar Axios

Se creó `src/config/axios.js` con `API_URL` de Vite.

El interceptor agrega automáticamente:

```text
Authorization: Bearer <token>
```

La llave del token en `localStorage` es `token`.

**Qué pedirle a la IA:**

- Crear una instancia reutilizable de Axios.
- Leer una variable de entorno de Vite.
- Agregar JWT automáticamente a cada solicitud.
- Mostrar errores sin exponer secretos.

### Paso 4: Crear el login

`src/views/login.jsx` contiene el formulario de correo y contraseña.

Al enviarlo:

1. Ejecuta `login(email, password)`.
2. Envía `POST /api/auth/login`.
3. Comprueba que el servidor haya devuelto un token.
4. Guarda el token.
5. Navega a `/dashboard`.

**Qué pedirle a la IA:**

- Crear el formulario con estados de carga y error.
- Deshabilitar el botón mientras se procesa.
- Guardar el token sin guardarlo nuevamente si falta.
- Manejar respuestas válidas e inválidas.

### Paso 5: Diseñar el dashboard

Se creó `Dashboard.jsx` dentro de `Layout`.

El dashboard incluye:

- Encabezado principal.
- Tarjetas de resumen.
- Inventario.
- Actividad reciente.
- Estados vacíos preparados para futuros datos.

**Qué pedirle a la IA:**

- Crear una vista basada en componentes.
- Usar semántica HTML y encabezados accesibles.
- Separar datos de presentación.
- Crear estados vacíos que indiquen cuándo faltan datos.

### Paso 6: Crear el layout

`Layout.jsx` reúne:

- Sidebar.
- Topbar.
- Contenido dinámico.
- Estado abierto o contraído del sidebar.
- Cierre de sesión.

Al cerrar sesión elimina `token` y navega a `/login`.

**Qué pedirle a la IA:**

- Crear un layout compartido.
- Mantener estado móvil y estado de escritorio.
- Limpiar el token al salir.
- Mostrar errores cuando falle el cierre de sesión.

### Paso 7: Consumir el menú dinámico

`Sidebar.jsx` llama a `getMenu()`, espera `menu` y convierte los nombres e iconos en componentes de Material UI.

También admite:

- Submenús.
- Colapso del sidebar.
- Versión móvil.
- Estados de carga y error.

**Qué pedirle a la IA:**

- Consumir el menú protegido desde la API.
- Asociar nombres e iconos.
- Ordenar elementos por `order`.
- Evitar un crash si la respuesta no es válida.

### Paso 8: Crear administración de cuentas

Se creó `/config/user` con:

- `AccountsManager.jsx`
- `AccountsForm.jsx`
- `AccountsList.jsx`
- `accounts.service.js`

Funciones disponibles:

- Consultar cuentas.
- Consultar roles.
- Crear cuenta.
- Editar cuenta.
- Activar cuenta.
- Desactivar cuenta.
- Eliminar cuenta.

**Qué pedirle a la IA:**

- Crear componentes controlados o con `FormData`.
- Validar campos antes de enviarlos.
- Mostrar estados de carga, guardado y eliminación.
- Confirmar la eliminación.
- Actualizar la tabla después de cada operación.

### Paso 9: Mejorar la navegación

El sidebar permite enlaces a configuraciones como `/config/user` y submódulos cargados desde el rol.

**Qué pedirle a la IA:**

- Conectar datos del menú con rutas reales.
- Marcar una ruta activa.
- Mantener el menú cerrado al navegar en móvil.
- Evitar enlaces que apunten a rutas inexistentes.

## 3. Archivos principales

- `src/main.jsx`: arranque de React y BrowserRouter.
- `src/routes/AppRoutes.jsx`: rutas.
- `src/views/login.jsx`: inicio de sesión.
- `src/views/Dashboard.jsx`: panel principal.
- `src/views/AccountsManager.jsx`: administración de cuentas.
- `src/components/layout.jsx`: estructura general.
- `src/components/sidebar.jsx`: navegación dinámica.
- `src/components/topbar.jsx`: barra superior.
- `src/components/account/AccountsForm.jsx`: formulario de cuentas.
- `src/components/account/AccountsList.jsx`: tabla de cuentas.
- `src/services/auth.service.js`: login.
- `src/services/menu.service.js`: menú del rol.
- `src/services/accounts.service.js`: operaciones de cuentas.
- `src/config/axios.js`: cliente HTTP y token.
- `public/dashboard.css`: estilos del dashboard.
- `public/login.css`: estilos del login.
- `server.js`: servidor de producción.

## 4. Flujo completo actual

```text
Usuario
  → Login
  → POST /api/auth/login
  → API devuelve JWT
  → Frontend guarda token
  → Navega a /dashboard
  → Axios agrega Bearer token
  → GET /api/menu
  → Sidebar muestra el menú del rol
```

Para cuentas:

```text
/config/user
  → GET /api/accounts
  → GET /api/roles
  → Crear o editar cuenta
  → POST/PUT/PATCH/DELETE /api/accounts
  → Actualizar tabla y mensajes
```

## 5. Inicio y build

```bash
cd "C:\Users\USUARIO\OneDrive\Desktop\Worldcar\Worldcar-front"
npm install
npm run dev
npm run build
npm start
```

Vite sirve en modo desarrollo y Express puede servir la carpeta `dist` en producción.

## 6. Próximos pasos

1. Proteger páginas que requieran sesión.
2. Redirigir a login si el token falta o vence.
3. Mostrar el usuario conectado en el topbar.
4. Configurar datos reales del inventario y ventas.
5. Evitar cargar el menú desde rutas incorrectas.
6. Revisar permisos por rol en la interfaz.
7. Agregar confirmaciones consistentes.
8. Agregar pruebas de login y cuentas.
9. Manejar expiración de sesión.
10. Mejorar estados de carga y mensajes.
