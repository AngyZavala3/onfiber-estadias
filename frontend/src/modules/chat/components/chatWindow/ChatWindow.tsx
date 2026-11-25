import React, { useEffect, useRef } from 'react';
import { type ChatWindowProps } from './types';
import { useChatScroll } from './hooks/useChatScroll';
import { ChatHeader } from './components/chatheader/ChatHeader';
import { MessageItem } from './components/messageitem/MessageItem';
import { ChatInput } from './components/chatinput/ChatInput';
import './ChatWindow.css';

/*
 Integra la cabecera del cliente, el área de visualización del historial de mensajes con auto-scroll dinámico y la barra inferior para el envío de nuevos mensajes.
 - {ChatWindowProps} props - Propiedades que incluyen el historial de mensajes,
 el callback de envío y el nombre del cliente activo.
 */
export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  onSendMessage,
  customerName,
}) => {
  // Hook personalizado para mantener el scroll al final automáticamente tras cada nuevo mensaje
  const messagesEndRef = useChatScroll(messages);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Mantiene el scroll estrictamente dentro del contenedor central evitando el desplazamiento del viewport
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  return (
    <div className="chat-window-container">
      {/* Cabecera del chat con información y estado del cliente */}
      <ChatHeader customerName={customerName} />
      {/* Área central desplazable con el historial de la conversación */}
      <div className="chat-messages-area" ref={scrollContainerRef}>
        {messages.map((msg) => (
          <MessageItem key={msg.id} message={msg} />
        ))}
        {/* Ancla invisible para posicionar el scroll automático */}
        <div ref={messagesEndRef} />
      </div>
      {/* Componente para la redacción y emisión de mensajes */}
      <ChatInput onSendMessage={onSendMessage} />
    </div>
  );
};