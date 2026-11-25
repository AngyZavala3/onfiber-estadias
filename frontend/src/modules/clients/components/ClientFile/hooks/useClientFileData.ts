// src/modules/clients/components/ClientFile/hooks/useClientFileData.ts
import { useMemo } from 'react';
import type { ActiveClient } from '../../../types/client.types';

export function useClientFileData(
  client: ActiveClient | null, 
  paymentsList: any[] = []
) {
  return useMemo(function () {
    // Si no hay cliente seleccionado, no devolvemos nada
    if (!client) {
      return null;
    }

    const c = client as any;
    
    // Obtenemos IDs y datos básicos del cliente
    const clientId = String(c.id || c.customerId || '');
    let formattedId = '';
    if (clientId !== '') {
      formattedId = String(Number(clientId) + 1000);
    }

    const clientName = (c.fullName || c.customer?.fullName || '').toLowerCase();
    const contractNum = (c.contractNumber || '').toLowerCase();

    // 1. Buscamos los pagos que le corresponden a este cliente
    const matchingPayments = paymentsList.filter(function (p) {
      const customer = p.contract?.customer || p.customer;
      const pRawId = String(customer?.id || p.clientId || p.customerId || '');
      const pName = (customer?.fullName || p.clientName || '').toLowerCase();
      const pContract = (p.contract?.contractNumber || p.contractNumber || '').toLowerCase();

      // Comprobamos si coincide por ID original, ID + 1000, contrato o nombre
      const coincideId = clientId !== '' && pRawId === clientId;
      const coincideFormatted = formattedId !== '' && pRawId === formattedId;
      const coincideContrato = contractNum !== '' && pContract !== '' && pContract === contractNum;
      const coincideNombre = clientName !== '' && pName !== '' && pName.includes(clientName);

      return coincideId || coincideFormatted || coincideContrato || coincideNombre;
    });

    // 2. Convertimos los pagos encontrados a una lista limpia para la tabla
    const history = matchingPayments.map(function (p, i) {
      let monto = p.amount;
      if (monto === undefined || monto === null) {
        monto = p.total || 0;
      }

      let concepto = p.concept || p.description;
      if (!concepto) {
        const nombrePlan = p.contract?.plan?.name || '';
        concepto = ('Mensualidad ' + nombrePlan).trim();
      }

      return {
        id: p.id || 'PAY-' + (i + 1),
        reference: p.referenceNumber || p.reference || p.id || 'PAY-' + (i + 1),
        date: p.paymentDate || p.createdAt || p.date || 'N/A',
        concept: concepto,
        amount: monto,
        status: p.status || 'Completado'
      };
    });

    // 3. Devolvemos la información completa estructurada
    const nombrePlan = c.plan?.name || 'Plan Estándar';
    const velocidad = c.plan?.speedMbps || 100;

    return {
      name: c.fullName || c.customer?.fullName || 'No registrado',
      id: c.id || c.customerId || 'N/A',
      phone: c.phoneNumber || c.phone || 'No registrado',
      email: c.email || 'No registrado',
      address: c.installationAddress || c.address || 'No registrado',
      plan: nombrePlan + ' (' + velocidad + ' Mbps)',
      ip: c.ipAddress || 'Sin IP',
      cutoff: c.billingCutoffDay || 'N/A',
      status: c.status || 'Inactivo',
      contract: c.contractNumber || 'N/A',
      history: history
    };
  }, [client, paymentsList]);
}