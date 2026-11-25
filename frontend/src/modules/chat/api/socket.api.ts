/* src/modules/chat/api/socket.api.ts */
import { io, Socket } from 'socket.io-client';

// Variable global para guardar la única conexión activa de Socket
let socketInstance: Socket | null = null;

// Obtenemos la URL del backend desde Vite o usamos el puerto 3001 por defecto
const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Función para obtener o crear la instancia del Socket
export const getSocket = (): Socket => {
  // Si la conexión no existe todavía, la creamos
  if (!socketInstance) {
    socketInstance = io(SOCKET_URL, {
      transports: ['websocket', 'polling'], // Protocolos soportados
      autoConnect: false, // La conexión se activa manualmente desde los hooks
      reconnection: true, // Intentar reconectar si se cae la red
      reconnectionAttempts: 5, // Intentos máximos de reconexión
      reconnectionDelay: 1000, // Tiempo de espera entre intentos (1 segundo)
    });
  }

  // Devolvemos la instancia del socket (creada o existente)
  return socketInstance;
};