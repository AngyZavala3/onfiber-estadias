import { useState, useMemo } from 'react';
import { type Payment } from '../types/types';

export const usePaymentFilter = (payments: Payment[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredPayments = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();

    return payments.filter((p) => {
      // Filtro por Estatus
      const matchStatus = statusFilter === 'ALL' || p.status === statusFilter;
      if (!matchStatus) return false;

      // Si no hay texto en el buscador, retorna verdadero directamente
      if (!query) return true;

      // Extracción segura de datos 
      const customer = p.contract?.customer || p.customer;
      const name = (customer?.fullName || '').toLowerCase();
      const address = (p.contract?.address || customer?.address || '').toLowerCase();
      const refNumber = (p.referenceNumber || '').toLowerCase();
      const contractNum = (p.contract?.contractNumber || '').toLowerCase();

      // ID original e ID con offset (+1000)
      const rawId = customer?.id;
      const formattedId = rawId ? String(Number(rawId) + 1000) : '';
      const rawIdStr = rawId ? String(rawId) : '';

      // Evaluación de coincidencias
      const matchQuery =
        name.includes(query) ||
        address.includes(query) ||
        formattedId.includes(query) ||
        rawIdStr.includes(query) ||
        refNumber.includes(query) ||
        contractNum.includes(query);

      return matchQuery;
    });
  }, [payments, searchTerm, statusFilter]);

  return {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    filteredPayments,
  };
};