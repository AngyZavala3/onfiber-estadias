import { useState, useEffect } from 'react';
import type { Customer } from '../../../types/chat.types';

// Hook para gestionar el formulario con la información del cliente
export const useCustomerFormState = (
  customer: Customer,
  onSaveCustomer?: (customer: Customer) => void
) => {
  // Estado local del formulario inicializado con los datos del cliente
  const [formData, setFormData] = useState({
    fullName: customer.fullName || '',
    address: customer.address || '',
    phone: customer.phone || '',
    telegramChatId: customer.telegramChatId || '',
    internetPlan: customer.internetPlan || '',
    lastPaymentDate: customer.lastPaymentDate || '',
    lastPaymentStatus: customer.lastPaymentStatus || 'PENDING',
  });

  // Si cambia el cliente seleccionado, actualizamos los inputs del formulario
  useEffect(() => {
    setFormData({
      fullName: customer.fullName || '',
      address: customer.address || '',
      phone: customer.phone || '',
      telegramChatId: customer.telegramChatId || '',
      internetPlan: customer.internetPlan || '',
      lastPaymentDate: customer.lastPaymentDate || '',
      lastPaymentStatus: customer.lastPaymentStatus || 'PENDING',
    });
  }, [customer]);

  // Actualiza un campo individual del formulario cuando el usuario escribe
  const handleFieldChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Función para guardar los cambios editados del cliente
  const handleCustomerSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!onSaveCustomer) return;

    onSaveCustomer({
      ...customer,
      fullName: formData.fullName,
      address: formData.address,
      phone: formData.phone,
      telegramChatId: formData.telegramChatId || null,
      internetPlan: formData.internetPlan,
      lastPaymentDate: formData.lastPaymentDate || undefined,
      lastPaymentStatus: formData.lastPaymentStatus as any,
    });
  };

  return { formData, handleFieldChange, handleCustomerSubmit };
};