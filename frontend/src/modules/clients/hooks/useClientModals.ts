import { useState } from 'react';
import type { ActiveClient } from '../types/client.types';

/*Custom Hook para administrar la visibilidad de las ventanas modales y la selección temporal del cliente activo para el expediente.
 - Objeto con estados y manejadores de apertura/cierre de modales.*/
export const useClientModals = () => {
  // Estado para el modal de alta/registro de nuevo cliente
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Estado para la vista de expediente flotante y el cliente que se examina
  const [selectedClient, setSelectedClient] = useState<ActiveClient | null>(null);
  const [isFileOpen, setIsFileOpen] = useState(false);

  /*Asigna el cliente objetivo y despliega el modal de expediente.
   - {ActiveClient} client: Cliente seleccionado en la tabla.*/
  const handleOpenClientFile = (client: ActiveClient) => {
    setSelectedClient(client);
    setIsFileOpen(true);
  };
  /*Cierra el expediente y limpia el cliente de la memoria.*/
  const handleCloseClientFile = () => {
    setIsFileOpen(false);
    setSelectedClient(null);
  };

  return {
    isModalOpen,
    openAddModal: () => setIsModalOpen(true),
    closeAddModal: () => setIsModalOpen(false),
    isFileOpen,
    selectedClient,
    handleOpenClientFile,
    handleCloseClientFile,
  };
};