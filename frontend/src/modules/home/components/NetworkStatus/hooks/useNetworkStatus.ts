import { useState, useEffect } from 'react';
import { fetchNetworkStatus } from '../services/networkService';
import type { NetworkData } from '../services/networkService';
export const useNetworkStatus = (pollIntervalMs: number = 30000) => {
  const [data, setData] = useState<NetworkData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setError(null);
      const networkData = await fetchNetworkStatus();
      setData(networkData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    // Opcional: auto-refrescar los datos cada X segundos
    const interval = setInterval(loadData, pollIntervalMs);
    return () => clearInterval(interval);
  }, [pollIntervalMs]);

  return { data, loading, error, refetch: loadData };
};