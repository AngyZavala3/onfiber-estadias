import React from 'react';
import { ChatWindow } from './components/chatWindow/ChatWindow';
import { CustomerDataPanel } from './components/CustumerDataPanel/CustomerDataPanel';
import { TelegramConversationList } from './components/chatWindow/components/telegramconversation/TelegramConversationList';
import { useChatPage } from './hooks/useChatPage/useChatPage';
import { DEFAULT_EMPTY_CUSTOMER } from './hooks/useChatPage/components/useCustomerSelection';
import './ChatPage.css';

/*
 Componente principal de la vista de Chat (Page Component).
 - Actúa como acomodo del layout en tres columnas:
  1. Lista lateral de conversaciones de Telegram.
  2. Ventana central de chat interactiva en tiempo real.
  3. Panel lateral derecho con detalles y edición del cliente.
Consume el custom hook fachada `useChatPage` para la gestión centralizada de estados y acciones.
 */
export const ChatPage: React.FC = () => {
  // Extracción de datos y handlers unificados desde la fachada useChatPage
  const {
    conversations,
    selectedCustomerId,
    setSelectedCustomerId,
    selectedCustomer,
    messages,
    loading,
    error,
    handleSendMessage,
    handleSaveCustomer,
  } = useChatPage();

  return (
    <div className="chat-module-layout">
      {/* Columna Izquierda: Listado de conversaciones activas e historial */}
      <TelegramConversationList
        conversations={conversations}
        selectedCustomerId={selectedCustomerId}
        onSelectConversation={setSelectedCustomerId}
        loading={loading}
        error={error}
      />

      {/* Columna Central: Ventana de mensajes del cliente seleccionado */}
      <ChatWindow
        messages={messages}
        onSendMessage={handleSendMessage}
        customerName={selectedCustomer?.fullName ?? 'Selecciona una conversación'}
      />

      {/* Columna Derecha: Formulario con datos del cliente y estado de cuenta */}
      <CustomerDataPanel
        customer={selectedCustomer ?? DEFAULT_EMPTY_CUSTOMER}
        onSaveCustomer={handleSaveCustomer}
      />
    </div>
  );
};