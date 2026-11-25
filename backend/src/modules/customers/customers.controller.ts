import { Controller, Get, Post, Patch, Put, Body, Param } from '@nestjs/common';
import { ClientsService } from './customers.service';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  // Registrar un nuevo cliente
  @Post()
  async create(@Body() body: any) {
    return this.clientsService.create({
      customerId: body.customerId ? Number(body.customerId) : undefined,
      fullName: body.fullName,
      phone: body.phone,
      address: body.address,
      internetPlan: body.internetPlan,
      ipAddress: body.ipAddress,
      routerMac: body.routerMac,
      cutoffDay: body.cutoffDay ? Number(body.cutoffDay) : undefined,
    });
  }

  // Obtener todos los clientes
  @Get()
  async getClients() {
    return this.clientsService.getActiveClients();
  }

  // Consultar un cliente por ID
  @Get(':id')
  async getClientById(@Param('id') id: string) {
    return this.clientsService.findOneWithPayments(id);
  }

  // NUEVO: Actualizar un cliente existente por ID
 @Patch(':id')
async update(@Param('id') id: string, @Body() body: any) {
  const customerId = Number(id); // Prisma requiere que sea number
  return this.clientsService.update(customerId, body);
}
}