import { useEffect, useRef } from 'react';

// Hook para hacer scroll automático hacia abajo en el chat cuando llegan nuevos mensajes
export const useChatScroll = <T,>(dependency: T) => {
  // Referencia al div invisible que colocamos al final del chat
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Cada vez que la lista de mensajes cambia (dependency), bajamos la vista suavemente
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [dependency]);

  // Retornamos la referencia para conectar con el JSX del componente
  return messagesEndRef;
};