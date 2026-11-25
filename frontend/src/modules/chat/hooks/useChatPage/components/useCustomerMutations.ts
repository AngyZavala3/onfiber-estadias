import { createCustomerApi, updateCustomerApi } from '../../../api/chatpage.api';
import type { Customer } from '../../../types/chat.types';

// Hook para crear clientes nuevos o actualizar su perfil (conecta con ChatCustomerService en NestJS)
export const useCustomerMutations = (
  selectedCustomerId: string | null,
  selectedCustomer: Customer,
  setConversations: React.Dispatch<React.SetStateAction<any[]>>,
  setSelectedCustomerId: (id: string) => void
) => {

  // 1. Crear un nuevo cliente usando su número de teléfono
  const handleCreateCustomer = async (phone: string) => {
    try {
      const newCustomer = await createCustomerApi(phone);

      // Preparamos el elemento para mostrarlo de inmediato en la lista lateral
      const newConversationItem: any = {
        ...newCustomer,
        id: String(newCustomer.id),
        lastTelegramMessage: {
          text: 'Nuevo cliente registrado',
          createdAt: new Date().toISOString(),
        },
      };

      // Colocamos la nueva conversación al inicio de la lista
      setConversations((prev: any[]) => [newConversationItem, ...prev]);

      // Seleccionamos automáticamente el cliente recién creado
      setSelectedCustomerId(String(newCustomer.id));

      return newCustomer;
    } catch (err: any) {
      console.error('Error al crear cliente por teléfono:', err);
      alert(`Error al guardar teléfono: ${err.message || err}`);
      return null;
    }
  };

  // 2. Guardar/Actualizar la información de perfil del cliente
  const handleSaveCustomer = async (customer: any) => {
    const realDbCustomerId = customer?.id || selectedCustomer?.id;

    if (!realDbCustomerId || realDbCustomerId === 'empty') {
      alert('No hay un cliente válido seleccionado para actualizar.');
      return;
    }

    try {
      // Guarda los cambios en la BD mediante el endpoint de clientes
      const updatedCustomer = await updateCustomerApi({ ...customer, id: realDbCustomerId });

      // Actualizamos la lista de conversaciones en pantalla sin recargar la página
      setConversations((current: any[]) =>
        current.map((item) => {
          if (String(item.id) === String(selectedCustomerId)) {
            return item.customer
              ? { ...item, customer: { ...item.customer, ...updatedCustomer } }
              : { ...item, ...updatedCustomer };
          }
          return item;
        })
      );
    } catch (err: any) {
      console.error('Error al guardar en base de datos:', err);
      alert(`Error al guardar: ${err.message || err}`);
    }
  };

  return { handleCreateCustomer, handleSaveCustomer };
};