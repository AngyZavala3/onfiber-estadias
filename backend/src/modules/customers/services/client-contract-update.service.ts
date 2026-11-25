import { Injectable, NotFoundException } from '@nestjs/common';
import { ClientStatus } from '@prisma/client';
import { PrismaService } from '../../../prisma/prisma.service';
import { parseClientStatus } from './mappers/client-status.mapper';
import { UpdateClientContractData } from './client-contract.types';

@Injectable()
export class ClientContractUpdateService {
  constructor(private readonly prisma: PrismaService) {}

  async update(id: number, data: UpdateClientContractData) {
    const customerId = Number(id);
    const customer = await this.prisma.customer.findUnique({
      where: { id: customerId },
      include: { contract: true },
    });

    if (!customer) {
      throw new NotFoundException(`Cliente con ID ${customerId} no encontrado`);
    }

    const targetStatus = parseClientStatus(data.status);
    const customerData: Record<string, unknown> = {};
    if (data.fullName !== undefined) customerData.fullName = data.fullName.trim();
    if (data.phone !== undefined) customerData.phone = data.phone.trim();

    const contractData: Record<string, unknown> = {};
    if (data.address !== undefined) contractData.address = data.address.trim();
    if (data.internetPlan !== undefined) contractData.internetPlan = data.internetPlan;
    if (data.ipAddress !== undefined) contractData.ipAddress = data.ipAddress;
    if (data.routerMac !== undefined) contractData.routerMac = data.routerMac;
    if (data.cutoffDay !== undefined) contractData.cutoffDay = Number(data.cutoffDay);
    if (targetStatus !== undefined) contractData.status = targetStatus;

    // Solo cambia el contrato si se recibió algún dato del contrato.
    if (customer.contract) {
      if (Object.keys(contractData).length > 0) {
        customerData.contract = { update: contractData };
      }
    } else if (Object.keys(contractData).length > 0) {
      const totalContracts = await this.prisma.contract.count();
      customerData.contract = {
        create: {
          contractNumber: `CTR-${1001 + totalContracts}`,
          address: data.address?.trim() || 'Sin dirección',
          internetPlan: data.internetPlan || 'Plan Estándar',
          ipAddress: data.ipAddress || null,
          routerMac: data.routerMac || null,
          cutoffDay: Number(data.cutoffDay) || 5,
          status: targetStatus || ClientStatus.ACTIVE,
        },
      };
    }

    return this.prisma.customer.update({
      where: { id: customerId },
      data: customerData,
      include: { contract: true },
    });
  }
}
