import { Socket } from 'socket.io-client';
import { type ChatMessage, type JoinChatDTO, type SendMessageDTO } from '../types/chat.types';

// 1. UNIRSE A UNA SALA DE CHAT
// Envía un evento al backend para entrar al canal/sala del cliente seleccionado
export const joinChatRoom = (socket: Socket, payload: JoinChatDTO) => {
  socket.emit('join_chat', payload);
};

// 2. SALIR DE UNA SALA DE CHAT
// Notifica al backend que el usuario salió de la conversación
export const leaveChatRoom = (socket: Socket, payload: JoinChatDTO) => {
  socket.emit('leave_chat', payload);
};

// 3. ENVIAR UN MENSAJE EN TIEMPO REAL
// Emite el mensaje nuevo al servidor para que lo procese y se lo mande al cliente
export const sendChatMessage = (
  socket: Socket,
  payload: SendMessageDTO & { telegramChatId?: string }
) => {
  socket.emit('send_message', payload);
};

// 4. ESCUCHAR EL HISTORIAL DE MENSAJES
// Se suscribe para recibir los mensajes pasados de la conversación
export const subscribeToChatHistory = (
  socket: Socket,
  callback: (history: ChatMessage[]) => void
) => {
  socket.on('chat_history', callback);

  // Retornamos esta función para limpiar y apagar el escucha cuando ya no se use
  return () => {
    socket.off('chat_history', callback);
  };
};

// 5. ESCUCHAR MENSAJES ENTRANTES EN TIEMPO REAL
// Se suscribe para recibir mensajes nuevos al instante (de la web o Telegram)
export const subscribeToReceiveMessage = (
  socket: Socket,
  callback: (message: ChatMessage) => void
) => {
  socket.on('receive_message', callback);

  // Retornamos la función de limpieza para remover la suscripción al desmontar
  return () => {
    socket.off('receive_message', callback);
  };
};

// Escucha los mensajes globales como respaldo si se perdió la sala privada.
export const subscribeToNewMessage = (
  socket: Socket,
  callback: (message: ChatMessage & { customerId?: string | number }) => void
) => {
  socket.on('newMessage', callback);
  return () => {
    socket.off('newMessage', callback);
  };
};