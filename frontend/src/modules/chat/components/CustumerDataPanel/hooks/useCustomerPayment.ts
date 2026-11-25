import { useState, useEffect } from 'react';
import { getSocket } from '../../../api/socket.api';

interface UseCustomerPaymentProps {
  customerId: string;
  initialStatus?: string | null;
  initialDate?: string | null;
}

// Hook para monitorear los pagos del cliente en tiempo real
export const useCustomerPayment = ({
  customerId,
  initialStatus,
  initialDate,
}: UseCustomerPaymentProps) => {
  const [paymentStatus, setPaymentStatus] = useState<string | null | undefined>(initialStatus);
  const [paymentDate, setPaymentDate] = useState<string | null | undefined>(initialDate);

  useEffect(() => {
    // 1. Asignamos los datos iniciales recibidos por props al cambiar de cliente
    setPaymentStatus(initialStatus);
    setPaymentDate(initialDate);

    // Evitamos realizar peticiones si el ID del cliente no es válido
    if (!customerId || customerId === 'empty' || customerId === 'null' || customerId === 'undefined') {
      return;
    }

    // 2. Consulta HTTP inicial para traer el último pago guardado
    fetch(`http://localhost:3001/api/payments/customer/${customerId}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          const lastPayment = Array.isArray(data) ? data[0] : data;
          if (lastPayment) {
            setPaymentStatus(lastPayment.status || lastPayment.lastPaymentStatus);
            setPaymentDate(lastPayment.paidAt || lastPayment.createdAt || lastPayment.lastPaymentDate);
          }
        }
      })
      .catch(() => {
        // En caso de falla, conserva los datos que ya tenía la vista
      });

    // 3. Suscripción por Sockets para recibir actualizaciones de pago en vivo
    const socket = getSocket();

    const handlePaymentUpdate = (data: { lastPaymentStatus: string; lastPaymentDate: string }) => {
      if (data.lastPaymentStatus) setPaymentStatus(data.lastPaymentStatus);
      if (data.lastPaymentDate) setPaymentDate(data.lastPaymentDate);
    };

    if (!socket.connected) {
      socket.connect();
    }

    // Nos unimos a la sala del cliente y escuchamos si hay un nuevo pago
    socket.emit('join_chat', { customerId });
    socket.on('customer_payment_updated', handlePaymentUpdate);

    // Limpiamos el evento cuando se cambia de cliente o se cierra el componente
    return () => {
      socket.off('customer_payment_updated', handlePaymentUpdate);
    };
  }, [customerId, initialStatus, initialDate]);

  return { paymentStatus, paymentDate };
};