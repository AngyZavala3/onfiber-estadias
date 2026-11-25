type ActivityType = 'pago' | 'cliente' | 'ticket';

interface CustomerInfo {
  fullName?: string | null;
  name?: string | null;
  firstName?: string | null;
  lastName?: string | null;
}

interface PaymentInfo {
  id: number;
  amount?: number | null;
  paidAt?: Date | string | null;
  contract?: { customer?: CustomerInfo | null } | null;
}

interface CustomerActivityInfo extends CustomerInfo {
  id: number;
  createdAt?: Date | string | null;
  created_at?: Date | string | null;
}

interface TicketActivityInfo {
  id: number;
  createdAt?: Date | string | null;
}

export interface RecentActivity {
  id: string;
  texto: string;
  fecha: string;
  tipo: ActivityType;
}

type Activity = Omit<RecentActivity, 'fecha'> & { fecha?: Date | string | null };

export function buildRecentActivity(
  recentPayments: PaymentInfo[],
  customers: CustomerActivityInfo[],
  recentTickets: TicketActivityInfo[],
): RecentActivity[] {
  const paymentActivities: Activity[] = recentPayments.map((payment) => ({
    id: `pay-${payment.id}`,
    texto: `Pago de $${payment.amount || 0} MXN registrado (${payment.contract?.customer?.fullName || payment.contract?.customer?.name || 'Cliente'})`,
    fecha: payment.paidAt,
    tipo: 'pago',
  }));

  const customerActivities: Activity[] = customers.slice(0, 5).map((customer) => {
    let name = customer.fullName || customer.name;
    if (!name && customer.firstName) {
      name = `${customer.firstName} ${customer.lastName || ''}`.trim();
    }

    return {
      id: `cust-${customer.id}`,
      texto: `Nuevo cliente registrado: ${name || 'Cliente'}`,
      fecha: customer.createdAt || customer.created_at,
      tipo: 'cliente',
    };
  });

  const ticketActivities: Activity[] = recentTickets.map((ticket) => ({
    id: `tick-${ticket.id}`,
    texto: `Ticket de soporte #${ticket.id} reportado`,
    fecha: ticket.createdAt,
    tipo: 'ticket',
  }));

  // Ordena todas las actividades por fecha y conserva las siete más recientes.
  return [...paymentActivities, ...customerActivities, ...ticketActivities]
    .filter((activity): activity is Activity & { fecha: Date | string } => Boolean(activity.fecha))
    .sort((first, second) => new Date(second.fecha).getTime() - new Date(first.fecha).getTime())
    .slice(0, 7)
    .map((activity) => ({
      ...activity,
      fecha: new Date(activity.fecha).toLocaleDateString('es-MX', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
    }));
}
