# Backend

Este backend usa NestJS, TypeScript, Prisma y PostgreSQL. Expone la API que consume el frontend y escucha en el puerto `3001`.

## Requisitos

- Node.js y npm.
- PostgreSQL en ejecución.
- Una base de datos vacía o preparada para este proyecto.

## Instalación

Abre una terminal dentro de la carpeta `backend` y ejecuta:

```bash
npm install
```

## Configuración

Crea un archivo llamado `.env` dentro de `backend` y agrega tu conexión a PostgreSQL:

```env
# Cambia estos valores por los de tu base de datos.
DATABASE_URL="postgresql://USUARIO:CONTRASENA@localhost:5432/NOMBRE_BASE?schema=public"

# Usa claves privadas en tus entornos reales.
JWT_SECRET="reemplaza-esta-clave"
ENCRYPTION_SECRET="reemplaza-esta-clave"

# Token del bot creado con @BotFather; no lo compartas ni lo subas al repositorio.
TELEGRAM_BOT_TOKEN=""
```

`DATABASE_URL` es obligatoria. El backend la usa para conectarse a PostgreSQL; Prisma también la necesita para crear y aplicar migraciones.

No subas el archivo `.env` al repositorio ni compartas sus claves.

Para habilitar Telegram, configura `TELEGRAM_BOT_TOKEN` en `backend/.env` con el token
vigente de @BotFather y reinicia el backend. El backend inicia automáticamente el bot
mediante polling y no requiere configurar un webhook público para desarrollo local.

El usuario debe iniciar una conversación con el bot. Para vincularlo con un cliente,
escribe desde Telegram:

```text
/vincular 5512345678
```

El número debe coincidir con el teléfono del cliente. También puede enviarse
`/start 5512345678`. Los mensajes normales se reciben en la aplicación y los
mensajes enviados desde el panel web se reenvían al chat vinculado.

## Base de datos

Para crear las tablas definidas en `prisma/schema.prisma`, ejecuta desde la carpeta `backend`:

```bash
# Genera el cliente que usa la aplicación.
npx prisma generate

# Aplica las migraciones en tu base de datos local.
npx prisma migrate dev
```

En un entorno de despliegue, aplica las migraciones existentes con:

```bash
npx prisma migrate deploy
```

### Despliegue en Render

El servicio se configura con el Blueprint `render.yaml` ubicado en la raíz del repositorio. Render ejecuta `npx prisma migrate deploy` antes de iniciar el backend.

Configura en Render las variables `DATABASE_URL`, `JWT_SECRET`, `ENCRYPTION_SECRET` y `CORS_ORIGIN`. `CORS_ORIGIN` debe contener la URL pública del frontend, sin `/` al final; para desarrollo local, usa `http://localhost:5173`. `PORT` lo proporciona Render automáticamente. `TELEGRAM_BOT_TOKEN` es opcional.

Para una prueba gratuita, el Blueprint solicita explícitamente el plan Free. El servicio puede suspenderse tras 15 minutos sin tráfico; Render Postgres Free vence a los 30 días, por lo que la guía de la raíz recomienda Neon Free para evitar esa expiración.

### Importante sobre seed

El archivo `prisma/seed.ts` actual elimina los registros de la base de datos. No ejecutes `npx prisma db seed` en una base con información que quieras conservar.

## Ejecutar el backend

```bash
# Inicia el servidor y reinícialo al guardar cambios.
npm run start:dev
```

La API estará en `http://localhost:3001/api`. Por ejemplo, el módulo del dashboard usa rutas bajo `/api/dashboard`.

Para compilar y ejecutar la versión de producción:

```bash
npm run build
npm run start:prod
```

## Módulos principales

- `auth`: inicio de sesión.
- `customers`: clientes y contratos.
- `payments`: pagos.
- `tickets`: tickets de soporte y agenda.
- `home`: métricas y datos del dashboard.
- `network`: estado de red.
- `chat`: chat y conexión con Telegram.
- `users`: usuarios del sistema.

Las rutas de la API se definen en los controladores de `src/modules` y todas usan el prefijo `/api`.

## Pruebas y compilación

```bash
# Ejecuta las pruebas unitarias.
npm run test

# Ejecuta las pruebas unitarias una vez, sin modo interactivo.
npm run test -- --runInBand

# Ejecuta las pruebas de integración.
npm run test:e2e

# Comprueba que TypeScript compile.
npm run build
```

## Carpetas importantes

- `src/modules`: controladores y servicios de cada parte del sistema.
- `src/common`: utilidades compartidas, como auditoría y cifrado.
- `src/prisma`: conexión de la aplicación con la base de datos.
- `prisma/schema.prisma`: modelos de la base de datos.
- `prisma/migrations`: cambios versionados de la base de datos.
- `test`: pruebas de integración.
