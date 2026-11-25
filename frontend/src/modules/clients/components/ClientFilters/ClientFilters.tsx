import React from 'react';
import './ClientFilters.css';

interface ClientFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
}

/*Componente de barra de filtros para la lista de clientes.
 - Permite realizar búsquedas de texto libre y filtrar la tabla de clientes según su estado de servicio en el sistema.
 */
export const ClientFilters: React.FC<ClientFiltersProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}) => {
  return (
    <div className="client-filters-container">
      <input
        type="text"
        placeholder="Buscar por nombre, contrato o IP..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="client-search-input"
      />
      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className="client-status-select"
      >
        <option value="all">Todos los Estados</option>
        <option value="active">Activo</option>
        <option value="suspended">Suspendido</option>
        <option value="cancelled">Cancelado</option>
      </select>
    </div>
  );
};