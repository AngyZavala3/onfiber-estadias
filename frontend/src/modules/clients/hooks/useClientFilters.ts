import { useState, useMemo } from 'react';
import type { ActiveClient } from '../types/client.types';

/*Custom Hook especializado en procesar búsquedas y filtros en memoria.
 - {ActiveClient[]} clients: Lista cruda de clientes obtenida del servidor.
 - Objeto con los estados de filtro y el listado resultante ya filtrado.
 */
export const useClientFilters = (clients: ActiveClient[]) => {
  // Estado para la barra de búsqueda por texto
  const [searchTerm, setSearchTerm] = useState('');
  // Estado para el filtro por selector de estado
  const [statusFilter, setStatusFilter] = useState('all');
  /*Cálculo memorizado que filtra la lista de clientes. Reevalúa solo si cambian 'clients', 'searchTerm' o 'statusFilter'.
   */
  const filteredClients = useMemo(() => {
    return clients.filter(client => {
      // Búsqueda en texto para Nombre, Número de Contrato o Dirección IP
      const matchesSearch = 
        client.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        client.contractNumber?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        client.ipAddress?.includes(searchTerm);
        
      // Coincidencia con el estado seleccionado en el desplegable
      const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [clients, searchTerm, statusFilter]);

  return {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    filteredClients,
  };
};