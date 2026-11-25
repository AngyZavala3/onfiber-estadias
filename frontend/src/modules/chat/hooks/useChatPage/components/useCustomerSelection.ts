import { useState, useEffect } from 'react';
import type { Customer } from '../../../types/chat.types';

// Estado por defecto cuando no hay ninguna conversación seleccionada
export const DEFAULT_EMPTY_CUSTOMER: Customer = {
  id: 'empty',
  fullName: 'Sin cliente seleccionado',
  address: '-',
  phone: '-',
  internetPlan: '-',
  lastPaymentDate: undefined,
  lastPaymentStatus: undefined,
  telegramChatId: null,
};

// Hook para seleccionar el cliente activo de la lista
export const useCustomerSelection = (conversations: any[]) => {
  const [selectedCustomerId, setSelectedCustomerIdState] = useState<string | null>(() => {
    const savedId = localStorage.getItem('isp_support_selected_customer');
    return savedId && savedId !== 'empty' ? savedId : null;
  });

  const setSelectedCustomerId = (customerId: string | null) => {
    setSelectedCustomerIdState(customerId);
    if (customerId) {
      localStorage.setItem('isp_support_selected_customer', customerId);
    } else {
      localStorage.removeItem('isp_support_selected_customer');
    }
  };

  // Al cargar las conversaciones, conserva el cliente guardado o selecciona el primero.
  useEffect(() => {
    if (conversations.length === 0) return;

    const savedId = selectedCustomerId && String(selectedCustomerId);
    const exists = savedId
      ? conversations.some((conversation: any) => String(conversation.id) === savedId)
      : false;

    if (exists) return;

    const firstId = conversations[0]?.id;
    if (firstId && String(firstId) !== 'empty') {
      setSelectedCustomerId(String(firstId));
    }
  }, [conversations, selectedCustomerId]);

  // Buscamos los datos completos del cliente seleccionado
  const selectedConversation = (selectedCustomerId && selectedCustomerId !== 'empty')
    ? conversations.find((c: any) => String(c.id) === String(selectedCustomerId))
    : null;

  const selectedCustomer = selectedConversation
    ? ((selectedConversation.customer || selectedConversation) as unknown as Customer)
    : DEFAULT_EMPTY_CUSTOMER;

  return {
    selectedCustomerId,
    setSelectedCustomerId,
    selectedCustomer,
  };
};