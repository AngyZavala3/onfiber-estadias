import React from 'react';
import { type Payment } from '../../types/types';
import './PaymentTableRow.css';

/*Propiedades del componente `PaymentTableRow`.
 - {Payment} payment - Objeto de datos que representa una transacción de pago individual.
 */
interface PaymentTableRowProps {
  payment: Payment;
}
/*Componente de presentación para renderizar una fila (`<tr>`) individual dentro de la tabla del historial de pagos. Maneja resolución defensiva de datos anidados y formatea montos económicos junto con badges visuales de estado.
 */
export const PaymentTableRow: React.FC<PaymentTableRowProps> = ({ payment }) => {
  // Resolución defensiva de la entidad cliente priorizando el objeto anidado en el contrato
  const customer = payment.contract?.customer || payment.customer;
  // Fallback en cascada para la dirección física del servicio o cliente
  const address = payment.contract?.address || customer?.address || 'Sin Domicilio';

  /*Mapea el código de estado del pago a su correspondiente etiqueta visual utilizando los estilos del sistema de diseño unificado.
   - {string} status: Código de estado recibido del backend
   - {JSX.Element} Elemento con la clase CSS y texto correspondiente.
   */
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'APPROVED':
      case 'COMPLETED':
        return <span className="status-badge badge-active">Aprobado</span>;
      case 'PENDING':
        return <span className="status-badge badge-pending">Pendiente</span>;
      case 'REJECTED':
        return <span className="status-badge badge-suspended">Rechazado</span>;
      default:
        return <span className="status-badge badge-neutral">{status}</span>;
    }
  };

  return (
    <tr>
      {/* Celda: Número de Referencia o ID de la Transacción */}
      <td className="payment-reference-cell">{payment.referenceNumber || payment.id}</td>

      {/* Celda: Información Principal y Secundaria del Cliente */}
      <td className="payment-customer-cell">
        <div className="customer-name">{customer?.fullName || 'Cliente Desconocido'}</div>
        <div className="customer-id-sub">ID: {customer?.id || 'N/A'}</div>
      </td>

      {/* Celda: Dirección de Cobro/Servicio */}
      <td className="payment-text-cell">{address}</td>

      {/* Celda: Monto Financiero Formateado */}
      <td className="payment-amount-cell">${payment.amount.toFixed(2)} {payment.currency || 'MXN'}</td>

      {/* Celda: Concepto o Motivo del Pago */}
      <td className="payment-text-cell">{payment.concept || 'N/A'}</td>

      {/* Celda: Badge de Estado del Pago */}
      <td>{getStatusBadge(payment.status)}</td>
    </tr>
  );
};