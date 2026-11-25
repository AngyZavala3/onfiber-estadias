/* backend/src/common/audit/audit.service.ts */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Registra cada operación crítica realizada por un usuario en la base de datos
   */
  async saveAudit(
    userId: number | string | undefined | null,
    action: string,
    targetTable: string,
    targetId: string | number,
    details: object,
  ) {
    // 1. Obtener un ID numérico válido. Si no existe, usamos un ID por defecto (ej: 1)
    const rawId = Number(userId);
    const validUserId = !isNaN(rawId) && rawId > 0 ? rawId : 1; 

    const auditData: any = {
      action,
      targetTable,
      targetId: Number(targetId),
      details: typeof details === 'string' ? details : JSON.stringify(details),
      user: {
        connect: { id: validUserId }, // Garantiza enviar siempre un id válido a la relación obligatoria
      },
    };

    return this.prisma.auditLog.create({
      data: auditData,
    });
  }
}