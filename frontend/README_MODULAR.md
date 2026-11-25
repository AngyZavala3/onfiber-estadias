# Estructura Modular del Proyecto

## 📁 Organización de Estilos CSS

### Variables CSS Centralizadas
Todos los colores, tipografías, espaciados y dimensiones están centralizados en:

- **`src/styles/variables/colors.css`** - Colores y fondos
- **`src/styles/variables/typography.css`** - Tipografía y texto
- **`src/styles/variables/spacing.css`** - Espacios y medidas

### Componentes CSS Reutilizables
Componentes de UI pre-estilizados y listos para usar:

- **`src/styles/components/buttons.css`** - Botones (`.btn`, `.btn-primary`, etc.)
- **`src/styles/components/inputs.css`** - Inputs y formularios (`.input`, `.label`, etc.)
- **`src/styles/components/cards.css`** - Tarjetas (`.card`, `.card-header`, etc.)
- **`src/styles/components/badges.css`** - Badges y etiquetas (`.badge`, `.badge-success`, etc.)
- **`src/styles/components/animations.css`** - Animaciones y transiciones

### Importación Automática
Todo se importa automáticamente en `src/styles/global.css`:

```css
@import './variables/colors.css';
@import './variables/typography.css';
@import './variables/spacing.css';
@import './components/buttons.css';
@import './components/inputs.css';
@import './components/cards.css';
@import './components/badges.css';
@import './components/animations.css';
```

## 🧩 Componentes Modulares

### CustomerDataPanel
El panel de datos del cliente ahora está dividido en componentes más pequeños:

- **`CustomerDataPanel.tsx`** - Componente principal
- **`components/CustomerForm/index.tsx`** - Formulario de datos del cliente
- **`components/AppointmentForm/index.tsx`** - Formulario de citas
- **`components/PaymentCard/index.tsx`** - Tarjeta de pagos

### Hooks Reutilizables
Hooks personalizados para lógica común:

- **`src/hooks/useForm.ts`** - Manejo de formularios con validación
- **`src/hooks/useApi.ts`** - Manejo de llamadas API
- **`src/hooks/useLiveSocket.ts`** - Conexión WebSocket
- **`src/hooks/useTelegramConversations.ts`** - Conversaciones de Telegram

### Utilidades
Funciones de ayuda simples y reutilizables:

- **`src/utils/helpers.ts`** - Funciones de formateo, validación, etc.

## 🎨 Uso de Estilos

### Ejemplo de Botones
```tsx
<button className="btn btn-primary">Guardar</button>
<button className="btn btn-secondary">Cancelar</button>
<button className="btn btn-danger">Eliminar</button>
```

### Ejemplo de Inputs
```tsx
<input className="input" placeholder="Nombre" />
<textarea className="input textarea" placeholder="Descripción" />
<select className="input select">
  <option>Opción 1</option>
</select>
```

### Ejemplo de Tarjetas
```tsx
<div className="card">
  <div className="card-header">
    <h3 className="card-title">Título</h3>
  </div>
  <div className="card-body">
    Contenido
  </div>
</div>
```

### Ejemplo de Badges
```tsx
<span className="badge badge-success">Activo</span>
<span className="badge badge-warning">Pendiente</span>
<span className="badge badge-danger">Error</span>
```

## 🔧 Tipos de Datos

Los tipos están centralizados y documentados:

```typescript
// Customer - Datos del cliente
interface Customer {
  id: string;
  fullName: string;
  address: string;
  phone: string;
  // ...
}

// AppointmentData - Datos de cita
interface AppointmentData {
  date: string;
  time: string;
  service: string;
  // ...
}
```

## 📝 Buenas Prácticas

1. **Usar variables CSS** en lugar de valores hardcoded
2. **Reutilizar componentes** en lugar de duplicar código
3. **Usar hooks personalizados** para lógica compartida
4. **Mantener componentes pequeños** y enfocados
5. **Documentar tipos** con interfaces claras

## 🚀 Crear Nuevos Componentes

Para crear un nuevo componente modular:

1. Crear carpeta: `src/components/NuevoComponente/`
2. Crear archivo: `index.tsx` con el componente
3. Crear archivo: `styles.css` con estilos específicos
4. Usar variables CSS y clases globales
5. Exportar desde el archivo principal

## 🐛 Solución de Problemas

### Estilos no aparecen
- Verificar que `global.css` esté importado en `main.tsx`
- Revisar que las rutas de importación sean correctas

### Componentes no renderizan
- Verificar que el componente esté exportado correctamente
- Revisar que las props coincidan con las interfaces

### Errores de TypeScript
- Verificar que los tipos estén importados
- Revisar que las interfaces estén bien definidas