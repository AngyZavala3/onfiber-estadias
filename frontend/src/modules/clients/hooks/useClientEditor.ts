import { useState } from 'react';
import { clientService } from '../services/clientServices';
import type { ActiveClient } from '../types/client.types';
import type { UpdateClientPayload } from '../types/client-payloads';

export function useClientEditor(reloadClients: () => void) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [clientToEdit, setClientToEdit] = useState<ActiveClient | null>(null);

  function handleOpenEditModal(client: ActiveClient) {
    setClientToEdit(client);
    setIsEditOpen(true);
  }

  function handleCloseEditModal() {
    setIsEditOpen(false);
    setClientToEdit(null);
  }

  async function handleSaveClient(updatedClient: UpdateClientPayload) {
    try {
      // El formulario puede enviar uno de estos dos nombres para el ID.
      const customerId = updatedClient.customerId || updatedClient.id;
      if (!customerId) {
        alert('Error: No se encontró el ID del cliente.');
        return;
      }

      await clientService.updateClient(customerId, updatedClient);
      // Recarga la tabla después de guardar los cambios.
      reloadClients();
      handleCloseEditModal();
    } catch (error) {
      console.error('Error al guardar el cliente:', error);
      alert('Ocurrió un error al intentar guardar los cambios.');
    }
  }

  return {
    isEditOpen,
    clientToEdit,
    handleOpenEditModal,
    handleCloseEditModal,
    handleSaveClient,
  };
}
