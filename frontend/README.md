# Frontend

Esta aplicación usa React, TypeScript y Vite. Al iniciar, muestra el login; después permite abrir las secciones de inicio, chat, clientes, calendario, pagos y red.

## Requisitos

- Node.js y npm.
- El backend del proyecto para usar datos reales. Consulta las instrucciones en [backend/README.md](../backend/README.md).

## Instalación

Abre una terminal dentro de la carpeta `frontend` y ejecuta:

```bash
npm install
```

## Conexión con el backend

El backend escucha por defecto en `http://localhost:3001`. El frontend también usa esa dirección si no se configura otra.

Si necesitas cambiarla, crea `frontend/.env`:

```env
# Escribe la dirección base del backend, sin agregar /api al final.
VITE_API_URL=http://localhost:3001
```

Reinicia Vite después de cambiar el archivo `.env` para que tome la nueva dirección.

### Despliegue en Vercel

Al importar el repositorio, selecciona `frontend` como **Root Directory** y configura `VITE_API_URL` con la URL pública del backend, sin `/api` al final. Esta variable se usa tanto para las peticiones HTTP como para la conexión Socket.IO.

## Iniciar en modo desarrollo

Primero inicia el backend en otra terminal. Después, desde `frontend`, ejecuta:

```bash
# Inicia Vite en http://localhost:5173 y actualiza la página al guardar cambios.
npm run dev
```

Vite reenvía las rutas `/api` y `/socket.io` al backend local.

## Compilar para producción

```bash
# Revisa los tipos de TypeScript y genera los archivos optimizados en dist/.
npm run build
```

Para probar localmente la compilación:

```bash
# Sirve los archivos generados en dist/.
npm run preview
```

## Revisar el código

```bash
# Busca problemas de estilo y errores comunes en el código.
npm run lint
```

## Organización del código

- `src/App.tsx`: muestra el login y cambia entre las secciones principales.
- `src/components`: componentes compartidos, como la barra de navegación.
- `src/modules`: pantallas y componentes organizados por sección.
- `src/api`: configuración compartida para las peticiones HTTP.
- `public`: archivos estáticos que se copian al compilar.
