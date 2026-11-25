import { Injectable, NotFoundException } from '@nestjs/common';
import { ClientStatus } from '@prisma/client';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateClientContractData } from './client-contract.types';

@Injectable()
export class ClientContractCreationService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateClientContractData) {
    const totalContracts = await this.prisma.contract.count();
    const contractNumber = `CTR-${1001 + totalContracts}`;

    // Si el cliente ya existe, agrega o actualiza su contrato.
    if (data.customerId) {
      const customerId = Number(data.customerId);
      const existingCustomer = await this.prisma.customer.findUnique({
        where: { id: customerId },
        include: { contract: true },
      });

      if (!existingCustomer) {
        throw new NotFoundException(`El cliente con ID ${customerId} no existe.`);
      }

      const fullName = data.fullName?.trim() || existingCustomer.fullName;
      const phone = data.phone?.trim() || existingCustomer.phone;
      const address = data.address?.trim() || existingCustomer.contract?.address || 'Sin dirección';

      return this.prisma.customer.update({
        where: { id: customerId },
        data: {
          fullName,
          phone,
          contract: {
            upsert: {
              create: {
                contractNumber,
                address,
                internetPlan: data.internetPlan,
                ipAddress: data.ipAddress || null,
                routerMac: data.routerMac || null,
                cutoffDay: Number(data.cutoffDay) || 5,
                status: ClientStatus.ACTIVE,
              },
              update: {
                address,
                internetPlan: data.internetPlan,
                ipAddress: data.ipAddress || null,
                routerMac: data.routerMac || null,
                cutoffDay: Number(data.cutoffDay) || 5,
              },
            },
          },
        },
        include: { contract: true },
      });
    }

    return this.prisma.customer.create({
      data: {
        fullName: data.fullName?.trim() || 'Cliente Sin Nombre',
        phone: data.phone?.trim() || 'Sin Teléfono',
        contract: {
          create: {
            contractNumber,
            address: data.address?.trim() || 'Sin dirección',
            internetPlan: data.internetPlan,
            ipAddress: data.ipAddress || null,
            routerMac: data.routerMac || null,
            cutoffDay: Number(data.cutoffDay) || 5,
            status: ClientStatus.ACTIVE,
          },
        },
      },
      include: { contract: true },
    });
  }
}
