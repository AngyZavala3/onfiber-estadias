// src/modules/home/components/RecentActivity/types.ts
export type ActivityType = 'pago' | 'cliente' | 'ticket' | 'sistema';

export interface Actividad {
  id: string;
  texto: string;
  fecha: string;
  tipo: ActivityType;
}