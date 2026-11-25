// src/modules/clients/mappers/client.mappers.ts
import type { ActiveClient } from '../../types/client.types';

/* Transforma un objeto DTO/Contrato proveniente de la API NestJS a la interfaz estrictamente tipada del frontend `ActiveClient`.
 - {any} rawData - Objeto sin procesar desde la respuesta HTTP.
 - {ActiveClient} Estructura normalizada para el consumo en la UI.
 */
export const mapContractToActiveClient = (rawData: any): ActiveClient => {
  // Manejo defensivo por si el contrato viene anidado en respuestas POST
  const contract = rawData.contract || rawData;

  return {
    id: String(rawData.id || contract.id),
    contractNumber: contract.contractNumber || 'CTR-N/A',
    fullName: rawData.fullName || rawData.customer?.fullName || 'Sin Nombre',
    identityDocument: 'N/A',
    phoneNumber: rawData.phone || rawData.customer?.phone || 'Sin Teléfono',
    email: rawData.email || 'sin-correo@ejemplo.com',
    installationAddress: contract.address || rawData.address || 'Sin Dirección',
    status: (contract.status || 'ACTIVE').toLowerCase(),
    plan: {
      planId: 'plan-db',
      name: contract.internetPlan || rawData.internetPlan || 'Plan Estándar',
      speedMbps: 100,
      monthlyFee: 0,
    },
    ipAddress: contract.ipAddress || 'Sin IP',
    routerMac: contract.routerMac || 'Sin MAC',
    billingCutoffDay: contract.cutoffDay || 5,
    createdAt: rawData.createdAt || new Date().toISOString(),
  };
};