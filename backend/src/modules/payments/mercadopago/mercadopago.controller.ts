import {
  Controller,
  Post,
  Get,
  Query,
  Param,
  Req,
  Res,
  BadRequestException,
  HttpStatus,
  UsePipes,
} from '@nestjs/common';
import { MercadoPagoService } from './mercadopago.service';

@Controller('mercadopago')
export class MercadoPagoController {
  constructor(private readonly mpService: MercadoPagoService) {}

  // 1. Crear enlace de cobro
  @Post('create-link')
  async createLink(@Req() req: any) {
    const body = req.body;
    if (!body || !body.customerId || !body.amount || !body.concept || !body.ngrokUrl) {
      throw new BadRequestException('Faltan datos obligatorios.');
    }

    return await this.mpService.createPaymentLink(
      Number(body.customerId),
      Number(body.amount),
      body.concept,
      body.ngrokUrl,
    );
  }

  // 2. Webhook: Recibe las notificaciones de Mercado Pago
  @Post('webhook')
  @UsePipes()
  handleWebhook(@Req() req: any, @Res() res: any, @Query() query: any) {
    // Respondemos OK inmediatamente a Mercado Pago para evitar timeouts
    res.status(HttpStatus.OK).json({ status: 'received' });

    const body = req.body || {};
    
    // Identificar el tipo de evento y el ID del pago
    const topic = body.topic || query.topic || body.type || query.type;
    const paymentId = body?.data?.id || query['data.id'] || query?.id || body?.id;

    console.log('📩 Webhook recibido payload:', JSON.stringify({ body, query }));

    // Si es una orden de compra en lugar de pago, o es la prueba del simulador (123456), ignoramos
    if (topic === 'merchant_order' || !paymentId || String(paymentId) === '123456') {
      return;
    }

    // Procesamos el pago en segundo plano
    setImmediate(() => {
      this.processPaymentInBackground(String(paymentId));
    });
  }

  // Método auxiliar para consultar el pago y guardarlo en la base de datos
  private async processPaymentInBackground(paymentId: string) {
    try {
      const paymentData = await this.mpService.getPayment(paymentId);

      if (paymentData && paymentData.status === 'approved') {
        const contractId = Number(paymentData.metadata?.contract_id);
        const referenceNumber = paymentData.external_reference || `MP-${paymentData.id}`;

        if (contractId) {
          try {
            const savedPayment = await this.mpService.savePaymentToDatabase({
              referenceNumber,
              contractId,
              amount: paymentData.transaction_amount,
              concept: paymentData.description || 'Pago de Servicio',
              paymentMethod: paymentData.payment_type_id || 'mercadopago',
            });

            console.log('✅ Pago guardado en la base de datos:', savedPayment);
          } catch (dbError) {
            // Si Mercado Pago vuelve a mandar el mismo pago, evitamos que falle la app
            console.log('ℹEl pago ya existe en la base de datos.');
          }
        }
      }
    } catch (error: any) {
      console.error('⚠️ Error procesando el pago en segundo plano:', error?.message || error);
    }
  }

  // 3. Historial general de pagos
  @Get('history')
  async getHistory() {
    return await this.mpService.getAllPaymentsWithCustomer();
  }

  // 4. Historial de pagos por cliente
  @Get('customer/:id')
  async getCustomerPayments(@Param('id') id: string) {
    const customerId = Number(id);
    if (isNaN(customerId)) {
      throw new BadRequestException('El ID del cliente debe ser un número.');
    }
    return await this.mpService.getPaymentsByCustomerId(customerId);
  }
}