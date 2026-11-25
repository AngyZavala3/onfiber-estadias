import React from 'react';
import './ChatHeader.css';

/*
 Propiedades del componente ChatHeader.
 -{string} customerName - Nombre completo del cliente activo en el chat.
 */
interface ChatHeaderProps {
  customerName: string;
}
/*
 Componente que muestra la cabecera del chat individual.
 Extrae la inicial del cliente para generar un avatar visual y muestra su nombre junto al indicador de estado en tiempo real.
 */
export const ChatHeader: React.FC<ChatHeaderProps> = ({ customerName }) => {
  const avatarLetter = customerName.charAt(0).toUpperCase();

  return (
    <div className="chat-header">
      <div className="user-info">
        {/* Avatar dinámico con la inicial del cliente */}
        <div className="user-avatar">{avatarLetter}</div>
        <div>
          <h4>{customerName}</h4>
          <span className="status-online">● En vivo</span>
        </div>
      </div>
    </div>
  );
};