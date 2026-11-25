import { ClientStatus } from '@prisma/client';

export function parseClientStatus(statusRaw?: string): ClientStatus | undefined {
  if (!statusRaw) return undefined;

  // El formulario puede enviar el estado en español o en inglés.
  const normalized = statusRaw.trim().toUpperCase();
  const statusMap: Record<string, ClientStatus> = {
    CANCELADO: ClientStatus.CANCELLED,
    CANCELLED: ClientStatus.CANCELLED,
    ACTIVO: ClientStatus.ACTIVE,
    ACTIVE: ClientStatus.ACTIVE,
    SUSPENDIDO: ClientStatus.SUSPENDED,
    SUSPENDED: ClientStatus.SUSPENDED,
    PENDIENTE: ClientStatus.PENDING_INSTALLATION,
    PENDING_INSTALLATION: ClientStatus.PENDING_INSTALLATION,
  };

  return statusMap[normalized] || (normalized as ClientStatus);
}
