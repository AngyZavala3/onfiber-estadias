import { buildMonthlyDashboardSeries } from './home-dashboard.mapper';

describe('buildMonthlyDashboardSeries', () => {
  it('returns all 12 months and keeps customer, cancellation, and payment totals', () => {
    const data = buildMonthlyDashboardSeries(
      [{ id: 4, fullName: 'Cliente Uno', phone: '5551234', createdAt: '2025-03-15T12:00:00' }],
      [{
        id: 12,
        updatedAt: '2025-03-20T12:00:00',
        contractNumber: 'CTR-1012',
        address: 'Calle Uno 123',
        internetPlan: 'Fibra 100 Mbps',
        customer: { fullName: 'Cliente Cancelado', phone: '5559876' },
      }],
      [{
        id: 9,
        amount: 450,
        paidAt: '2025-03-22T12:00:00',
        contract: { customer: { id: 4, fullName: 'Cliente Uno' } },
      }],
    );

    expect(data.clientRegistrations).toHaveLength(12);
    expect(data.clientCancellations).toHaveLength(12);
    expect(data.paymentsCollected).toHaveLength(12);
    expect(data.clientRegistrations[2]).toMatchObject({ month: 'Mar', value: 1 });
    expect(data.clientRegistrations[2].customers[0]).toMatchObject({
      id: 4,
      fullName: 'Cliente Uno',
      phone: '5551234',
    });
    expect(data.clientCancellations[2]).toMatchObject({ month: 'Mar', value: 1 });
    expect(data.clientCancellations[2].details[0]).toMatchObject({
      id: 12,
      clientName: 'Cliente Cancelado',
      phone: '5559876',
      contractNumber: 'CTR-1012',
      plan: 'Fibra 100 Mbps',
      address: 'Calle Uno 123',
      date: expect.any(String),
    });
    expect(data.paymentsCollected[2]).toMatchObject({ month: 'Mar', value: 450 });
    expect(data.paymentsCollected[2].details[0]).toMatchObject({
      id: 4,
      customerName: 'Cliente Uno',
      amount: 450,
    });
  });
});