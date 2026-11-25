const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

interface CancelledContract {
  id?: number;
  updatedAt?: Date | string | null;
  contractNumber?: string;
  address?: string;
  internetPlan?: string;
  customer?: {
    fullName?: string | null;
    phone?: string | null;
  } | null;
}

export interface CancellationDetail {
  id: number | string;
  clientName: string;
  phone?: string;
  contractNumber?: string;
  plan?: string;
  address?: string;
  date: string;
}

// Agrupa clientes, cancelaciones y pagos en las series que consume el dashboard.
export function buildMonthlyDashboardSeries(
  customers: any[],
  cancelledContracts: CancelledContract[],
  approvedPayments: any[],
) {
  const registrations: Record<string, { value: number; customers: any[] }> = {};
  const cancellations: Record<string, { value: number; details: CancellationDetail[] }> = {};
  const payments: Record<string, { value: number; details: any[] }> = {};

  MONTHS.forEach((month) => {
    registrations[month] = { value: 0, customers: [] };
    cancellations[month] = { value: 0, details: [] };
    payments[month] = { value: 0, details: [] };
  });

  customers.forEach((customer: any) => {
    const date = customer.createdAt || customer.created_at || customer.fechaRegistro;
    if (!date) return;

    const month = MONTHS[new Date(date).getMonth()];
    if (!registrations[month]) return;

    registrations[month].value += 1;
    const name = customer.fullName || customer.name || customer.nombre ||
      (customer.firstName ? `${customer.firstName} ${customer.lastName || ''}`.trim() : 'Cliente registrado');
    const phone = customer.phone || customer.telefono || customer.phoneNumber || 'Sin teléfono';

    registrations[month].customers.push({
      id: customer.id,
      fullName: name,
      razonSocial: name,
      phone,
      createdAt: date,
    });
  });

  cancelledContracts.forEach((contract) => {
    if (!contract.updatedAt) return;

    const month = MONTHS[new Date(contract.updatedAt).getMonth()];
    const monthlyCancellations = cancellations[month];
    if (!monthlyCancellations) return;

    monthlyCancellations.value += 1;
    monthlyCancellations.details.push({
      id: contract.id || contract.contractNumber || monthlyCancellations.value,
      clientName: contract.customer?.fullName || 'Cliente sin nombre',
      phone: contract.customer?.phone || undefined,
      contractNumber: contract.contractNumber,
      plan: contract.internetPlan,
      address: contract.address,
      date: new Date(contract.updatedAt).toLocaleDateString('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
    });
  });

  approvedPayments.forEach((payment: any) => {
    if (!payment.paidAt) return;

    const month = MONTHS[new Date(payment.paidAt).getMonth()];
    if (!payments[month]) return;

    payments[month].value += payment.amount || 0;
    const customer = payment.contract?.customer;
    let customerName = 'Cliente no registrado';

    if (customer) {
      if (customer.name) {
        customerName = customer.name;
      } else if (customer.fullName) {
        customerName = customer.fullName;
      } else if (customer.firstName) {
        customerName = `${customer.firstName} ${customer.lastName || ''}`.trim();
      }
    }

    payments[month].details.push({
      id: payment.contract?.customer?.id || payment.id,
      customerName,
      amount: payment.amount || 0,
      date: new Date(payment.paidAt).toLocaleDateString('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
    });
  });

  return {
    clientRegistrations: MONTHS.map((month) => ({
      month,
      label: month,
      value: registrations[month].value,
      customers: registrations[month].customers,
    })),
    clientCancellations: MONTHS.map((month) => ({
      month,
      label: month,
      value: cancellations[month].value,
      details: cancellations[month].details,
    })),
    paymentsCollected: MONTHS.map((month) => ({
      month,
      label: month,
      value: payments[month].value,
      details: payments[month].details,
    })),
  };
}