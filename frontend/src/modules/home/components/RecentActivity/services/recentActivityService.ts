// src/modules/home/components/RecentActivity/services/recentActivityService.ts
import type { Actividad } from '../types';

export const fetchRecentActivity = async (): Promise<Actividad[]> => {
  const response = await fetch('http://localhost:3001/api/dashboard/recent-activity');

  if (!response.ok) {
    throw new Error(`Error al obtener actividades recientes (${response.status})`);
  }

  return response.json();
};