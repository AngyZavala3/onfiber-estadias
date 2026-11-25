import React from 'react';
import { type Message } from '../../types';
import './MessageItem.css';

/*
 Propiedades para el componente MessageItem.
 -{Message} message - Objeto con los datos del mensaje (texto, emisor, timestamp, origen).
 */
interface MessageItemProps {
  message: Message;
}

/*
 Componente que renderiza una burbuja de mensaje individual dentro de la conversación.
 Determina automáticamente la alineación (izquierda/derecha) según el emisor y muestra metadatos como la hora y si proviene de una integración externa (Telegram).
 */

export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isSupport = message.senderType === 'SUPPORT';

  // Formatea la fecha ISO a un formato de hora legible
  const formattedTime = new Date(message.createdAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    /* Contenedor principal con clase dinámica para controlar la alineación del mensaje */
    <div className={`message-bubble-wrapper ${isSupport ? 'support-side' : 'customer-side'}`}>
      <div className="message-bubble">
        <p>{message.text}</p>
        <div className="message-meta">
          <span>{formattedTime}</span>
          {/* Badge condicional para mensajes originados en Telegram */}
          {message.isFromTelegram && <span className="telegram-tag">vía Telegram</span>}
        </div>
      </div>
    </div>
  );
};