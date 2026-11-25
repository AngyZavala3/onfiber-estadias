// src/modules/clients/hooks/usePayments.ts
import { useState, useEffect } from 'react';
import { paymentService } from '../../payments/api/payment.api';

// Hook sencillo para cargar los pagos
export function usePayments() {
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(function () {
    let isMounted = true;

    async function cargarPagos() {
      try {
        const data = await paymentService.getPayments();
        if (isMounted && Array.isArray(data)) {
          setPayments(data);
        }
      } catch (error) {
        console.error('Error al cargar la lista global de pagos:', error);
      }
    }

    cargarPagos();

    return function () {
      isMounted = false;
    };
  }, []);

  return { payments };
}