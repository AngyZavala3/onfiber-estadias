import { useTelegramConversations } from '../useTelegramConversations';
import { useLiveSocket } from '../useLiveSocket';
import { useCustomerSelection } from './components/useCustomerSelection';
import { useCustomerMutations } from './components/useCustomerMutations';
import { useAppointmentSchedule } from './components/useAppointmentSchedule';

// Hook Principal que orquesta la vista del Chat uniendo todos los submódulos
export const useChatPage = () => {
  // 1. Cargar las conversaciones de Telegram (ChatCustomerService)
  const { conversations, setConversations, loading, error } = useTelegramConversations();

  // 2. Gestionar qué cliente está seleccionado
  const { selectedCustomerId, setSelectedCustomerId, selectedCustomer } =
    useCustomerSelection(conversations);

  // 3. Conexión Socket para mensajes en vivo (ChatMessagesService / Gateway)
  const { messages, sendMessage } = useLiveSocket(selectedCustomerId ?? '');

  // 4. Funciones para crear y actualizar cliente
  const { handleCreateCustomer, handleSaveCustomer } = useCustomerMutations(
    selectedCustomerId,
    selectedCustomer,
    setConversations,
    setSelectedCustomerId
  );

  // 5. Función para agendar citas
  const { handleScheduleAppointment } = useAppointmentSchedule(selectedCustomerId);

  // Función para enviar mensajes desde el panel Web
  const handleSendMessage = (text: string) => {
    if (!selectedCustomerId || selectedCustomerId === 'empty') return;

    const telegramChatId = (selectedCustomer as any)?.telegramChatId;

    // Enviamos el mensaje pasando el ID del cliente y su Telegram Chat ID si está vinculado
    sendMessage(text, 'user-support-id', telegramChatId ? String(telegramChatId) : undefined);
  };

  // Devolvemos todos los datos y funciones que usarán los componentes visuales
  return {
    conversations,
    selectedCustomerId,
    setSelectedCustomerId,
    selectedCustomer,
    messages,
    loading,
    error,
    handleSendMessage,
    handleCreateCustomer,
    handleSaveCustomer,
    handleScheduleAppointment,
  };
};