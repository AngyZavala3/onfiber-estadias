import React from 'react';
import { type TelegramConversation } from '../../../../hooks/useTelegramConversations';
import './TelegramConversationList.css';

/*
 Propiedades para el componente TelegramConversationList.
 - {TelegramConversation[]} conversations - Listado de conversaciones de Telegram.
 - {string | null} selectedCustomerId - ID del cliente o conversación seleccionada actualmente.
 -{(customerId: string) => void} onSelectConversation - Callback ejecutado al seleccionar una conversación.
 - {boolean} loading - Indicador del estado de carga de las conversaciones.
 - {string | null} error - Mensaje de error en caso de fallo en la petición.
 */
interface TelegramConversationListProps {
  conversations: TelegramConversation[];
  selectedCustomerId: string | null;
  onSelectConversation: (customerId: string) => void;
  loading: boolean;
  error: string | null;
}

/*
 Componente de barra lateral (Sidebar) que renderiza la lista de chats activos provenientes de Telegram.
 Maneja estados condicionales (carga, error, lista vacía) y destaca la conversación seleccionada.
 */
export const TelegramConversationList: React.FC<TelegramConversationListProps> = ({
  conversations,
  selectedCustomerId,
  onSelectConversation,
  loading,
  error,
}) => {
  return (
    <aside className="telegram-conversation-list">
      <div className="conversation-list-header">
        <h3>Conversaciones Telegram</h3>
      </div>
      <div className="conversation-list-items">
        {/* Renderizado condicional: Carga -> Error -> Estado Vacío -> Lista de Conversaciones */}
        {loading ? (
          <div className="conversation-empty">Cargando conversaciones...</div>
        ) : error ? (
          <div className="conversation-empty">{error}</div>
        ) : conversations.length === 0 ? (
          <div className="conversation-empty">No hay conversaciones de Telegram.</div>
        ) : (
          conversations.map((conversation) => (
            <button
              key={conversation.id}
              className={`conversation-card ${conversation.id === selectedCustomerId ? 'selected' : ''}`}
              type="button"
              onClick={() => onSelectConversation(String(conversation.id))}
            >
              {/* Información principal del cliente y badge del canal */}
              <div 
              className="conversation-card-main">
                <div>
                  <span className="conversation-name">{conversation.fullName}</span>
                  <span className="conversation-info">{conversation.phone}</span>
                </div>
                <span className="conversation-status">Telegram</span>
              </div>
              <p className="conversation-preview">
                {conversation.lastTelegramMessage?.text || 'Sin mensajes recientes'}
              </p>
              {/* Metadatos inferiores: Fecha/Hora del último mensaje y estado de pago */}
              <div className="conversation-meta">
                
                <span className="conversation-time">
                  {conversation.lastTelegramMessage
                    ? new Date(conversation.lastTelegramMessage.createdAt).toLocaleString()
                    : '—'}
                </span>
              
              </div>
            </button>
          ))
        )}
      </div>
    </aside>
  );
};
