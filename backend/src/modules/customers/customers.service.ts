// backend/src/modules/customers/customers.service.ts (o clients.service.ts)
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClientContractService } from './services/client-contract.service';
import { CreateClientContractData, UpdateClientContractData } from './services/client-contract.types';

@Injectable()
export class ClientsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly clientContractService: ClientContractService,
  ) {}

  async create(data: CreateClientContractData) {
    return this.clientContractService.create(data);
  }

  async update(id: number, data: UpdateClientContractData) {
    return this.clientContractService.update(id, data);
  }

  // 3. CONSULTAR CLIENTES QUE TIENEN CONTRATO
  async getActiveClients() {
    return this.prisma.contract.findMany({
      include: {
        customer: true,
        payments: {
          orderBy: { paidAt: 'desc' },
        },
      },
      orderBy: { id: 'desc' },
    });
  }

  // 4. HISTORIAL DE PAGOS Y DETALLES DEL CLIENTE
  async findOneWithPayments(id: string | number) {
    const idNumero = Number(id);

    const contrato = await this.prisma.contract.findFirst({
      where: { customerId: idNumero },
      include: {
        customer: true,
        payments: {
          orderBy: { paidAt: 'desc' },
        },
      },
    });

    if (!contrato) {
      throw new NotFoundException('Cliente o contrato no encontrado');
    }

    return contrato;
  }
}