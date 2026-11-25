// src/network/network.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class NetworkService {
  constructor(private prisma: PrismaService) {}

  async getSimulatedMetricsByQuery(query: string) {
    const rawQuery = (query || '').trim();
    const isAll = !rawQuery || rawQuery.toLowerCase() === 'all';
    const queryAsNumber = Number(rawQuery);

    // Consulta en Prisma por nombre, contrato, teléfono o IP
    const customers = await this.prisma.customer.findMany({
      where: isAll ? {} : {
        OR: [
          ...(!isNaN(queryAsNumber) && queryAsNumber > 0 ? [{ id: queryAsNumber }] : []),
          { fullName: { contains: rawQuery, mode: 'insensitive' } },
          { phone: { contains: rawQuery, mode: 'insensitive' } },
          { contract: { contractNumber: { contains: rawQuery, mode: 'insensitive' } } },
          { contract: { ipAddress: { contains: rawQuery, mode: 'insensitive' } } },
        ],
      },
      include: { contract: true },
      take: 20,
    });

    const matchingClients = customers.map((c) => ({
      id: c.id,
      fullName: c.fullName,
      ipAddress: c.contract?.ipAddress || 'Sin IP',
      contractNumber: c.contract?.contractNumber || 'Sin Contrato',
      status: c.contract?.status || 'INACTIVE',
    }));

    // Si es la carga inicial ('all'), no selecciona a ningún cliente
    const selectedClient = isAll ? null : customers[0];

    const clientName = selectedClient
      ? selectedClient.fullName
      : (isAll ? 'Seleccione un cliente...' : `Sin coincidencias (${rawQuery})`);

    const clientIp = selectedClient?.contract?.ipAddress || '---';
    const contractStatus = selectedClient?.contract?.status;

    // Verificar si el contrato está cancelado o suspendido
    const isServiceInactive = contractStatus === 'CANCELLED' || contractStatus === 'SUSPENDED';

    // Métricas: Si no hay cliente o el contrato está inactivo/cancelado -> 0 Mbps y 0 ms
    let speed = 0;
    let ping = 0;

    let rawLog = '';
    let translatedLog = 'En espera de selección de cliente';
    let status = 'INFO';

    if (selectedClient) {
      if (isServiceInactive) {
        // --- CLIENTE CANCELADO O SUSPENDIDO ---
        speed = 0;
        ping = 0;
        
        const isCancelled = contractStatus === 'CANCELLED';
        rawLog = `INTERFACE_DISABLED on ${clientIp}`;
        translatedLog = isCancelled 
          ? 'Servicio CANCELADO. Conexión de red desactivada.' 
          : 'Servicio SUSPENDIDO por falta de pago.';
        status = 'WARNING';
      } else {
        // --- CLIENTE ACTIVO ---
        speed = 100 + Math.floor(Math.random() * 3) - 1;
        ping = 18 + Math.floor(Math.random() * 3) - 1;

        const rawLogs = [
          `DHCPACK on ${clientIp}`,
          `High ping latency: ${ping + 80}ms`,
          `PPPoE link down on ETH0`,
        ];
        rawLog = rawLogs[Math.floor(Math.random() * rawLogs.length)];

        translatedLog = 'Dispositivo conectado correctamente';
        if (rawLog.includes('PPPoE')) { 
          translatedLog = 'Pérdida de conexión en la fibra'; 
          status = 'ERROR'; 
        }
        if (rawLog.includes('High ping')) { 
          translatedLog = 'Lentitud detectada en la red'; 
          status = 'WARNING'; 
        }
      }
    }

    return {
      clientName,
      clientIp,
      contractStatus,
      isServiceInactive,
      matchingClients,
      ping,
      speed,
      rawLog,
      translatedLog,
      status,
      time: new Date().toLocaleTimeString('es-MX'),
    };
  }
}