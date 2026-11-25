import React from 'react';
import { type Payment } from './types/types';
import { usePaymentFilter } from './hooks/usePaymentFilter';
import { PaymentFilters } from './components/PaymentFilters/PaymentFilters';
import { PaymentTableRow } from './components/PaymentTableRow/PaymentTableRow';
import './PaymentHistoryTable.css';

/*Propiedades del componente `PaymentHistoryTable`.
 - {Payment[]} payments - Listado de pagos obtenidos del servidor.*/
interface PaymentHistoryTableProps {
  payments: Payment[];
}

/*Componente que renderiza la tabla con el historial de pagos.
 -Integra los controles de filtrado mediante `usePaymentFilter` y mapea la lista de transacciones a filas individuales (`PaymentTableRow`).*/
export const PaymentHistoryTable: React.FC<PaymentHistoryTableProps> = ({ payments }) => {
  // Hook para controlar la búsqueda por texto y filtro de estado
  const { 
    searchTerm, 
    setSearchTerm, 
    statusFilter, 
    setStatusFilter, 
    filteredPayments 
  } = usePaymentFilter(payments);

  return (
    <div className="payment-history-container">
      {/* Barra superior de herramientas de filtrado */}
      <PaymentFilters 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      {/* Contenedor responsivo para la tabla*/}
      <div className="payment-table-wrapper">
        <table className="payment-table">
          <thead>
            <tr>
              <th>Referencia</th>
              <th>Cliente / Razón Social</th>
              <th>Domicilio</th>
              <th>Monto</th>
              <th>Concepto</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.length > 0 ? (
              // Mapeo iterativo de transacciones filtradas
              filteredPayments.map((payment) => (
                <PaymentTableRow 
                  key={payment.id} 
                  payment={payment} 
                />
              ))
            ) : (
              // Fila informativa cuando la lista no retorna coincidencias
              <tr>
                <td colSpan={6} className="payment-table-empty">
                  No se encontraron pagos con los criterios seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};