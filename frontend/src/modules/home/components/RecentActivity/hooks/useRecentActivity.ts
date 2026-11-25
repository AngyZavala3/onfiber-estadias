// src/modules/home/components/RecentActivity/hooks/useRecentActivity.ts
import { useState, useEffect } from 'react';
import { fetchRecentActivity } from '../services/recentActivityService';
import type { Actividad } from '../types';

export const useRecentActivity = (pollIntervalMs: number = 30000) => {
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadActivities = async () => {
    try {
      setError(null);
      const data = await fetchRecentActivity();
      setActividades(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar actividad');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivities();
    const interval = setInterval(loadActivities, pollIntervalMs);
    return () => clearInterval(interval);
  }, [pollIntervalMs]);

  return { actividades, loading, error, refetch: loadActivities };
};