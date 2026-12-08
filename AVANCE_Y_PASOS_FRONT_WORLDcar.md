# Avance y pasos del frontend de Worldcar

Documento actualizado al 7 de diciembre de 2026.

## Empieza aquí: receta sencilla para reconstruir la página

Esta guía es para volver a crear la página desde el principio y llegar a las funciones que ya tiene Worldcar. Primero debe funcionar la API; después la página se conecta a ella. Conserva la carpeta actual como ejemplo y no la borres mientras aprendes.

**Regla de oro:** haz un paso y pruébalo antes de seguir. Si algo no sale, nos quedamos en ese paso y lo arreglamos juntos.

### Los ingredientes

- Node.js y npm: sirven para ejecutar la página e instalar herramientas.
- VS Code: aquí abrirás y editarás los archivos.
- La API de Worldcar encendida: la página necesita pedirle datos.
- La dirección de la API para configurar la conexión. No pongas contraseñas ni tokens en el código.

### El orden de la receta

1. **Preparar la masa:** crear una aplicación con React y Vite.
   - **Debe quedar así:** la página abre en el navegador usando `npm run dev`.
2. **Preparar las pantallas:** crear el login y las rutas para cambiar de pantalla.
   - **Debe quedar así:** `/login` muestra el formulario y una dirección desconocida muestra la página 404.
3. **Conectar con la API:** configurar Axios con la dirección de la API.
   - **Debe quedar así:** la página puede enviar una solicitud a la API.
4. **Hacer el login:** enviar correo y contraseña a la API y guardar el token recibido.
   - **Debe quedar así:** un login correcto abre el dashboard; uno incorrecto muestra un mensaje.
5. **Armar el panel:** crear el layout, el menú lateral, la barra superior y el dashboard.
   - **Debe quedar así:** las pantallas comparten el mismo diseño y el botón de cerrar sesión borra el token.
6. **Servir el menú:** pedir a la API el menú usando el token.
   - **Debe quedar así:** el menú aparece según el rol de la cuenta.
7. **Preparar cuentas:** crear la pantalla para consultar, agregar, editar, activar, desactivar y eliminar cuentas.
   - **Debe quedar así:** los cambios se ven en la lista y los errores se muestran con claridad.
8. **Probar y servir la página:** ejecutar `npm run build` para comprobar que está lista para producción.

**Importante:** no necesitas entender todas las palabras técnicas antes de empezar. En cada paso te explicaré qué abrir, qué copiar y cómo reconocer que funcionó. La API se termina primero; luego hacemos esta receta.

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

## 2. Historia cronológica: qué fuiste haciendo y qué pediste a la IA

Esta cronología se reconstruyó con los pedidos anteriores y con los archivos que existen ahora. Los textos bajo **Pedido a la IA** resumen lo que solicitaste; los pedidos de diseño y correcciones se explican con palabras sencillas para que puedas repetir el proceso.

### 25 de noviembre: empezar la aplicación web

1. Pediste crear una web app con React, una pantalla de login y rutas para verla en `/` o `/login`.
2. En ese primer pedido también mencionaste Express y Nodemon. La estructura que existe hoy terminó separando responsabilidades: React y Vite construyen la interfaz; Express está en `server.js` para servir la versión compilada cuando se ejecuta en producción.

**Qué significa:** React dibuja las pantallas; Vite permite trabajar y probarlas durante el desarrollo; React Router cambia de pantalla sin recargar todo el sitio. Express no dibuja el login: sirve los archivos ya construidos.

**Pedido a la IA:** “Voy a crear una webApp con React… crea las rutas en el directorio routes y el primer componente login en views que se renderice en `/` o `/login`”.

**Archivos que intervienen:** `package.json`, `index.html`, `src/main.jsx`, `src/routes/AppRoutes.jsx`, `src/views/login.jsx` y `server.js`.

### 26 de noviembre: conectar el login con la API

3. Pediste crear `axios.js` usando `API_URL` del archivo `.env`, y guardar los estilos CSS dentro de `public`.
4. Pediste crear e implementar un servicio `login` que enviara las credenciales a `api/auth/login`.
5. También pediste configurar CORS en la API para permitir la comunicación desde el frontend.

**Qué significa:** el componente del login recoge el correo y la contraseña; el servicio los envía a la API; Axios centraliza la URL base. La API actual espera las propiedades `email` y `password`.

**Pedidos a la IA, resumidos en orden:** “Crea axios.js para configurar la URL_BASE a partir de API_URL del .env”; “en public agrega lo que sea CSS”; “crea un método login que consuma `api/auth/login`”; “implementa el servicio login para iniciar sesión”; “instala y configura CORS para recibir peticiones externas”.

**Archivos que intervienen:** `src/config/axios.js`, `src/services/auth.service.js`, `src/views/login.jsx`, `public/login.css` y la configuración de CORS en la API.

### 2 de diciembre: enviar el token y crear el dashboard

6. Pediste que Axios leyera el token de `localStorage` y lo enviara en el encabezado de cada petición a la API.
7. Pediste crear los componentes principales del panel (layout, sidebar y topbar) y una vista de dashboard, con estilo moderno en tonos marrones y beige.
8. Luego pediste conectar ese diseño con el login y mantener el CSS en `public`.

**Qué significa:** el login guarda el token cuando la API lo devuelve. Axios puede adjuntarlo para que la API reconozca al usuario en las peticiones protegidas. El layout es el marco común; sidebar y topbar son la navegación lateral y la barra superior.

**Pedidos a la IA, resumidos en orden:** “Configura axios.js tomando el token de localStorage y enviándolo en todas las peticiones”; “crea los tres componentes y el dashboard con estilo marrón y beige”; “vincula eso con el login y el CSS va en public”.

**Archivos que intervienen:** `src/config/axios.js`, `src/components/layout.jsx`, `src/components/sidebar.jsx`, `src/components/topbar.jsx`, `src/views/Dashboard.jsx` y `public/dashboard.css`.

### 3 de diciembre: mostrar el menú de la API y pulir la navegación

9. Pediste crear un servicio que consumiera `api/menu` y llamarlo al renderizar el sidebar.
10. Compartiste un ejemplo de respuesta con opciones como Dashboard, Configuración, Inventario y Ventas, algunas con submódulos. Pediste que ese menú se mostrara en el sidebar.
11. Después solicitaste, en este orden, scroll; un sidebar que pudiera contraerse; una vista 404 (NotFound); un botón para cerrar sesión; mantener el layout también en NotFound; y submenús que pudieran contraerse.
12. Fuiste ajustando el diseño: las flechas, la posición y el ancho del sidebar/topbar, los espacios del contenido, los iconos Material UI y la apariencia del menú contraído. En una corrección aclaraste que el control para contraer debía quedarse en el sidebar.

**Qué significa:** el servicio pide el menú a la API; el sidebar transforma esa respuesta en enlaces. NotFound se muestra cuando una URL no coincide con una pantalla. Cerrar sesión elimina el token guardado.

**Pedidos a la IA, resumidos en orden:** “Importa Axios, consume `api/menu` y crea el servicio”; “consume el servicio de menú al renderizar el sidebar”; “renderiza en el sidebar el menú que devuelve la API”; “implementa un scroll”; “haz el menú retráctil”; “crea una vista NotFound y un botón para cerrar sesión”; “mantén sidebar y topbar en NotFound”; “haz que los submenús se puedan retraer”; después pediste corregir flechas, espacios e iconos y dejar el botón de contraer en el sidebar.

**Archivos que intervienen:** `src/services/menu.service.js`, `src/components/sidebar.jsx`, `src/components/layout.jsx`, `src/components/topbar.jsx`, `src/views/NotFound.jsx`, `src/routes/AppRoutes.jsx` y `public/dashboard.css`.

### 3 al 7 de diciembre: crear administración de cuentas

13. Preguntaste si ya existía un componente para listar usuarios.
14. Luego pediste un CRUD de cuentas: `AccountsList.jsx` y `AccountsForm.jsx` dentro de `AccountsManager`, accesible en `/config/user`.
15. En los siguientes ajustes pediste agregar usuarios y activar o desactivar cuentas, y después avisaste que la sección de administración no funcionaba para que se revisara.
16. El resultado actual incluye consulta de cuentas y roles, creación, edición, cambio de estado y eliminación con confirmación; también muestra mensajes de carga, error y éxito.

**Qué significa:** CRUD son las operaciones básicas: crear (Create), consultar (Read), actualizar (Update) y eliminar (Delete). El formulario captura los datos; la lista muestra las cuentas y sus acciones; el servicio llama a los endpoints de la API.

**Pedidos a la IA, resumidos en orden:** “¿Tengo componente para listar los usuarios?”; “crea un componente CRUD importando AccountsList y AccountsForm en AccountsManager, que se renderiza en `config/user`”; “método para activar/desactivar y agregar usuarios”; “en admin users no está funcionando, revisa”.

**Archivos que intervienen:** `src/views/AccountsManager.jsx`, `src/components/account/AccountsForm.jsx`, `src/components/account/AccountsList.jsx`, `src/services/accounts.service.js` y `src/routes/AppRoutes.jsx`.

### 7 de diciembre: separar las guías para poder repetir el trabajo

17. Pediste actualizar la guía del backend, crear una guía equivalente para el frontend y dejar ambas fuera de las carpetas `Worldcar Api` y `Worldcar-front`.
18. También preguntaste si las explicaciones eran para alguien que está empezando, con pasos y ejemplos de qué pedirle a la IA. Esta guía se amplía con ese propósito.

**Archivos de guía:** `AVANCE_Y_PASOS_API_WORLDcar.md` y `AVANCE_Y_PASOS_FRONT_WORLDcar.md`, ambos en la carpeta principal del proyecto.

## 3. Resumen técnico para ubicarte

La siguiente guía resume las funciones que ya existen. Léela junto con la cronología de arriba: esta sección explica las partes; no pretende ser una lista exacta de cada pedido.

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

## 4. Archivos principales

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

## 5. Flujo completo actual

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

## 6. Inicio y build

```bash
cd "C:\Users\USUARIO\OneDrive\Desktop\Worldcar\Worldcar-front"
npm install
npm run dev
npm run build
npm start
```

Vite sirve en modo desarrollo y Express puede servir la carpeta `dist` en producción.

## 7. Próximos pasos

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
