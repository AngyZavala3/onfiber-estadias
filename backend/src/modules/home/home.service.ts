import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { buildMonthlyDashboardSeries } from './home-dashboard.mapper';
import { buildRecentActivity } from './mappers/recent-activity.mapper';

@Injectable()
export class HomeService {
  constructor(private readonly prisma: PrismaService) {}

  async getHomeDashboardData() {
    // Cuenta los datos que aparecen en las tarjetas del inicio.
    const totalClients = await this.prisma.contract.count();
    const activeServices = await this.prisma.contract.count({ where: { status: 'ACTIVE' } });
    const pendingPayments = await this.prisma.payment.count({ where: { status: 'PENDING' } });
    const networkAlerts = await this.prisma.workTicket.count({ where: { status: 'PENDING' } });

    // Carga los datos que usan las gráficas.
    const approvedPayments = await this.prisma.payment.findMany({
      where: { status: 'APPROVED' },
      include: { contract: { include: { customer: true } } },
      orderBy: { paidAt: 'desc' },
    });
    const customers = await this.prisma.customer.findMany({ orderBy: { createdAt: 'desc' } });
    const cancelledContracts = await this.prisma.contract.findMany({
      where: { status: 'CANCELLED' },
      select: {
        id: true,
        updatedAt: true,
        contractNumber: true,
        address: true,
        internetPlan: true,
        customer: {
          select: {
            fullName: true,
            phone: true,
          },
        },
      },
    });

    // Busca los registros más recientes para la lista de actividad.
    const recentPayments = await this.prisma.payment.findMany({
      take: 5,
      orderBy: { paidAt: 'desc' },
      include: { contract: { include: { customer: true } } },
    });
    const recentTickets = await this.prisma.workTicket.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    });
    const recentActivity = buildRecentActivity(recentPayments, customers, recentTickets);

    const { clientRegistrations, clientCancellations, paymentsCollected } =
      buildMonthlyDashboardSeries(customers, cancelledContracts, approvedPayments);

    // Hace una consulta pequeña para medir la respuesta de la base de datos.
    const startTime = Date.now();
    await this.prisma.$queryRaw`SELECT 1`;
    const dbLatencyMs = Date.now() - startTime;
    const calculatedUptime = totalClients > 0
      ? Number((100 - (networkAlerts / totalClients) * 10).toFixed(2))
      : 100;

    return {
      metrics: { totalClients, activeServices, pendingPayments, networkAlerts },
      clientRegistrations,
      clientCancellations,
      paymentsCollected,
      recentActivity,
      networkStatus: {
        uptime: Math.max(calculatedUptime, 90.0),
        latencyMs: dbLatencyMs,
        packetLossPercent: networkAlerts > 0 ? 0.02 : 0,
        outagesCount: networkAlerts,
      },
    };
  }
}