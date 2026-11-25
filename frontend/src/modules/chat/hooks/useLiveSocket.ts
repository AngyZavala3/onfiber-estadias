import { useState, useEffect, useCallback } from 'react';
import { type ChatMessage } from '../types/chat.types';
import { getSocket } from '../api/socket.api';
import {
  joinChatRoom,
  leaveChatRoom,
  sendChatMessage,
  subscribeToChatHistory,
  subscribeToReceiveMessage,
  subscribeToNewMessage,
} from '../api/chat.socket';

// Custom hook para conectar la sala de chat en tiempo real mediante WebSockets
export const useLiveSocket = (customerId: string) => {
  // Guardamos la lista de mensajes del chat actual
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const socket = getSocket();
  const [isConnected, setIsConnected] = useState<boolean>(socket.connected);

  useEffect(() => {
    // Si no hay un ID de cliente válido, limpiamos los mensajes y cancelamos la conexión
    if (!customerId || customerId === 'empty' || customerId === 'null' || customerId === 'undefined') {
      setMessages([]);
      return;
    }

    // Funciones para actualizar el estado de la conexión
    const onConnect = () => {
      setIsConnected(true);
      joinChatRoom(socket, { customerId });
    };
    const onDisconnect = () => setIsConnected(false);

    // Escuchamos los eventos de conexión del Socket
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    // Si el socket está desconectado, iniciamos la conexión
    if (!socket.connected) {
      socket.connect();
    }

    // Entramos a la sala de chat privada del cliente
    joinChatRoom(socket, { customerId });

    // 1. Cargamos el historial inicial de mensajes
    const unsubscribeHistory = subscribeToChatHistory(socket, (history) => {
      // Evitamos mensajes duplicados usando un Map por ID
      const uniqueHistory = Array.from(
        new Map(history.map((msg) => [msg.id, msg])).values()
      );
      setMessages(uniqueHistory);
    });

    // 2. Escuchamos los mensajes nuevos que van llegando en tiempo real
    const addMessageIfCurrent = (newMessage: ChatMessage & { customerId?: string | number }) => {
      setMessages((prev) => {
        // Si el mensaje ya existe en el estado, no lo volvemos a agregar
        if (prev.some((msg) => String(msg.id) === String(newMessage.id))) {
          return prev;
        }
        return [...prev, newMessage];
      });
    };

    const unsubscribeMessages = subscribeToReceiveMessage(socket, addMessageIfCurrent);

    // Respaldo global: también se usa para mensajes que llegaron sin estar en la sala privada.
    const unsubscribeNewMessages = subscribeToNewMessage(socket, (newMessage) => {
      if (
        newMessage.customerId !== undefined &&
        String(newMessage.customerId) === String(customerId)
      ) {
        addMessageIfCurrent(newMessage);
      }
    });

    // Limpieza de eventos al cambiar de chat o cerrar el componente
    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      leaveChatRoom(socket, { customerId });
      unsubscribeHistory();
      unsubscribeMessages();
      unsubscribeNewMessages();
    };
  }, [socket, customerId]);

  // Función para enviar un nuevo mensaje de texto
  const sendMessage = useCallback(
    (text: string, userId: string, telegramChatId?: string) => {
      if (
        socket.connected &&
        customerId &&
        customerId !== 'empty' &&
        customerId !== 'null' &&
        customerId !== 'undefined'
      ) {
        sendChatMessage(socket, {
          customerId,
          text,
          userId,
          telegramChatId,
        });
      }
    },
    [socket, customerId]
  );

  return {
    messages,
    sendMessage,
    isConnected,
  };
};