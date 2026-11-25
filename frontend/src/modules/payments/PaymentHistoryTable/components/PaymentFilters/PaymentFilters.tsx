import React from 'react';
import './PaymentFilters.css';

/*Propiedades del componente `PaymentFilters`.
 - {string} searchTerm - Término actual para la búsqueda por texto.
 - {function} onSearchChange - Callback emitido al modificar el texto de búsqueda.
 - {string} statusFilter - Estado seleccionado en el filtro desplegable.
 - {function} onStatusChange - Callback emitido al cambiar la opción del selector de estado.
 */
interface PaymentFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
}

/*Componente de presentación (Dumb Component) para la barra de filtros de pagos. Proporciona un campo de búsqueda en texto libre y un selector desplegable para filtrar el historial de pagos por su estado de procesamiento.*/
export const PaymentFilters: React.FC<PaymentFiltersProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}) => {
  return (
    <div className="payment-filters-bar">
      {/* Campo de búsqueda por cliente o número de referencia */}
      <input
        type="text"
        className="input"
        placeholder="Buscar por cliente o nº de referencia..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* Selector de estado de pago */}
      <select
        className="input select"
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="ALL">Todos los Estados</option>
        <option value="APPROVED">Aprobados</option>
        <option value="PENDING">Pendientes</option>
        <option value="REJECTED">Rechazados</option>
      </select>
    </div>
  );
};