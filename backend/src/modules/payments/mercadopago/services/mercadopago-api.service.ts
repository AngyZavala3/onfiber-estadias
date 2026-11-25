import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../../prisma/prisma.service';

@Injectable()
export class MercadoPagoApiService {
  constructor(private readonly prisma: PrismaService) {}

  private getAccessToken(): string {
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN?.trim();

    if (!accessToken) {
      throw new InternalServerErrorException(
        'Configura MERCADOPAGO_ACCESS_TOKEN en el entorno del backend.',
      );
    }

    return accessToken;
  }

  async createPaymentLink(customerId: number, amount: number, concept: string, ngrokUrl: string) {
    if (!customerId || !amount || !concept || !ngrokUrl) {
      throw new BadRequestException('Faltan datos obligatorios para generar la preferencia.');
    }

    const customer = await this.prisma.customer.findUnique({
      where: { id: Number(customerId) },
      include: { contract: true },
    });

    if (!customer) {
      throw new NotFoundException(`El cliente con ID ${customerId} no existe.`);
    }

    if (!customer.contract) {
      throw new NotFoundException(`El cliente ${customer.fullName} no tiene un contrato registrado.`);
    }

    const accessToken = this.getAccessToken();
    const cleanTunnelUrl = ngrokUrl.replace(/\/$/, '');
    const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        items: [{ title: concept, unit_price: Number(amount), quantity: 1, currency_id: 'MXN' }],
        payer: { name: customer.fullName },
        metadata: { customer_id: customer.id, contract_id: customer.contract.id },
        external_reference: `PAY-2026-${Math.floor(Math.random() * 900 + 100)}`,
        notification_url: `${cleanTunnelUrl}/api/mercadopago/webhook`,
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.init_point) {
      throw new InternalServerErrorException(
        data.message || 'No se pudo generar la preferencia en Mercado Pago.',
      );
    }

    return {
      init_point: data.init_point,
      sandbox_init_point: data.sandbox_init_point,
      id: data.id,
    };
  }

  async getPayment(paymentId: string) {
    const accessToken = this.getAccessToken();
    const response = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) {
      throw new InternalServerErrorException(`Error al obtener el pago ${paymentId} de Mercado Pago.`);
    }

    return response.json();
  }
}
