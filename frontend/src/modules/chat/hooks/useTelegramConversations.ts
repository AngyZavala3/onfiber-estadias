import { useEffect, useState } from 'react';
import { type Customer } from '../types/chat.types';
import { getSocket } from '../api/socket.api';
import { buildUrl } from '../../../api/base';

// Interfaz para la estructura de una conversación
export interface TelegramConversation {
  id: string | number;
  customerId?: number;
  fullName?: string;
  phone?: string;
  telegramChatId?: string;
  lastPaymentStatus?: string;
  customer?: Customer;
  lastTelegramMessage?: {
    text: string;
    createdAt: string;
  };
}

// Custom hook para traer y sincronizar la lista de conversaciones de Telegram
export const useTelegramConversations = () => {
  const [conversations, setConversations] = useState<TelegramConversation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 1. Carga inicial de conversaciones mediante HTTP (GET)
  useEffect(() => {
    const fetchConversations = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(buildUrl('/chat/telegram-conversations'));
        if (!response.ok) throw new Error(`Error: ${response.statusText}`);

        const data: TelegramConversation[] = await response.json();
        setConversations(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  // 2. Sincronización en vivo con WebSockets cuando se vincula un cliente de Telegram
  useEffect(() => {
    const socket = getSocket();

    if (!socket.connected) socket.connect();

    // Actualiza la conversación en la lista o la añade al inicio si es nueva
    const handleTelegramLinked = (linkedCustomer: TelegramConversation) => {
      setConversations((prev) => {
        const exists = prev.some((c) => String(c.id) === String(linkedCustomer.id));

        return exists
          ? prev.map((c) => (String(c.id) === String(linkedCustomer.id) ? { ...c, ...linkedCustomer } : c))
          : [linkedCustomer, ...prev];
      });
    };

    // Actualiza la vista previa cuando llega un mensaje nuevo.
    const handleNewMessage = (message: {
      customerId?: string | number;
      text?: string;
      createdAt?: string;
    }) => {
      if (message.customerId === undefined) return;

      setConversations((prev) =>
        prev.map((conversation) =>
          String(conversation.id) === String(message.customerId)
            ? {
                ...conversation,
                lastTelegramMessage: {
                  text: message.text || 'Mensaje recibido',
                  createdAt: message.createdAt || new Date().toISOString(),
                },
              }
            : conversation
        )
      );
    };

    // Escuchamos el evento cuando Telegram vincula a un cliente
    socket.on('telegram_linked', handleTelegramLinked);
    socket.on('newMessage', handleNewMessage);

    // Cancelamos el listener para evitar duplicados en memoria
    return () => {
      socket.off('telegram_linked', handleTelegramLinked);
      socket.off('newMessage', handleNewMessage);
    };
  }, []);

  return { conversations, setConversations, loading, error };
};