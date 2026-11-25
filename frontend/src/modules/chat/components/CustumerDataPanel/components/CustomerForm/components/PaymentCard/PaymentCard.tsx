import React from 'react';
import './PaymentCard.css';

interface PaymentCardProps {
  date?: string | null;
  status?: string | null;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({ date, status }) => {
  const currentStatus = (status || 'SIN PAGO').toUpperCase();

  const formattedDate = date && date !== 'Sin registros'
    ? new Date(date).toLocaleDateString([], {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      })
    : 'Sin registros';

  const getBadgeClass = (st: string) => {
    if (['APPROVED', 'COMPLETED', 'PAID', 'PAGADO'].includes(st)) return 'success';
    if (['PENDING', 'PENDIENTE'].includes(st)) return 'warning';
    if (['REJECTED', 'FAILED', 'RECHAZADO'].includes(st)) return 'danger';
    return 'neutral';
  };

  return (
    <div className="panel-card-payment">
      <h4>Último Pago Vinculado</h4>
      <div className="payment-row">
        <span>Fecha:</span>
        <strong>{formattedDate}</strong>
      </div>
      <div className="payment-row">
        <span>Estado:</span>
        <span className={`badge badge-${getBadgeClass(currentStatus)}`}>
          {currentStatus}
        </span>
      </div>
    </div>
  );
};