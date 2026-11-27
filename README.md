# OnFiber

Monorepo del sistema OnFiber:

- `frontend/`: React, TypeScript y Vite; se despliega en Vercel.
- `backend/`: NestJS, Prisma y PostgreSQL; se despliega como servicio persistente en Render.

Los documentos y archivos de trabajo que están en la carpeta principal no se agregan al repositorio.

## Despliegue

### 1. GitHub

Sube este proyecto como un repositorio privado. El archivo `.gitignore` de la raíz limita el repositorio a `backend/`, `frontend/`, este README y `render.yaml`; también se excluyen `.env`, dependencias, compilaciones y la base de datos local.

### 2. PostgreSQL

Para una prueba sin costo mensual, puedes usar Neon Free, que no requiere tarjeta y ofrece PostgreSQL. Revisa sus límites y respalda tus datos. La base gratuita temporal de Render no se usa en esta configuración y expira a los 30 días. No uses `backend/dev.db` ni subas credenciales al repositorio.

### 3. Backend en Render

En Render, crea un servicio desde el Blueprint `render.yaml` del repositorio. En la configuración del servicio define:

- `DATABASE_URL`: URL de PostgreSQL de producción.
- `JWT_SECRET`: clave privada aleatoria para firmar tokens.
- `ENCRYPTION_SECRET`: clave privada aleatoria para cifrar datos.
- `CORS_ORIGIN`: URL de Vercel del frontend, sin `/` al final.
- `TELEGRAM_BOT_TOKEN`: opcional; déjalo sin configurar si no se usará Telegram.

Render ejecuta las migraciones Prisma antes de iniciar el servidor. El backend escucha en el puerto `PORT` que proporciona Render.

### 4. Frontend en Vercel

Importa el mismo repositorio en Vercel y configura:

- **Root Directory:** `frontend`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** `VITE_API_URL` con la URL pública del backend Render, sin `/api` al final.

Después de guardar la URL del frontend, agrega esa URL en `CORS_ORIGIN` del backend y vuelve a desplegarlo. `VITE_API_URL` también se utiliza para la conexión Socket.IO del chat.

## Desarrollo local

Consulta [backend/README.md](./backend/README.md) y [frontend/README.md](./frontend/README.md) para instalar dependencias, configurar variables locales y ejecutar cada aplicación.
