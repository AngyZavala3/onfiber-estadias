import { useState, useEffect } from 'react';
import { fetchHomeChartsData, type HomeDashboardResponse } from '../services/homeServices';

export function useHomeData() {
  const [loading, setLoading] = useState<boolean>(true);
  const [metrics, setMetrics] = useState({
    totalClients: 0,
    activeServices: 0,
    pendingPayments: 0,
    networkAlerts: 0,
  });

  const [chartsData, setChartsData] = useState<Omit<HomeDashboardResponse, 'metrics'>>({
    clientRegistrations: [],
    clientCancellations: [],
    paymentsCollected: [],
    networkStatus: { uptime: 100, latencyMs: 0, packetLossPercent: 0, outagesCount: 0 },
  });

  // Función flexible que acepta cualquier estructura y devuelve la lista completa de meses sin perder details
  const normalizarAnioCompleto = (datosBackend: any[] = []): any[] => {
    const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

    return meses.map((mes) => {
      // Busca coincidencias en label, month, mes, etc.
      const encontrado = datosBackend.find((item) => {
        const textoLabel = String(item?.label || item?.month || item?.mes || '').toLowerCase();
        return textoLabel.includes(mes.toLowerCase());
      });

      const valorCalculado = encontrado 
        ? Number(encontrado.value ?? encontrado.amount ?? encontrado.cantidad ?? encontrado.total ?? 0)
        : 0;

      // Extraemos la lista de detalles del registro del backend
      const detallesRecibidos = encontrado?.details || encontrado?.detalles || encontrado?.pagos || [];

      return {
        ...encontrado,       // Mantiene metadatos originales
        label: mes,
        month: mes,
        value: valorCalculado,
        details: detallesRecibidos, // PRESERVA LOS DETALLES DE CLIENTES Y PAGOS
      };
    });
  };

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        const data = await fetchHomeChartsData();
        if (isMounted) {
          setMetrics(data.metrics);
          setChartsData({
            clientRegistrations: normalizarAnioCompleto(data.clientRegistrations) as any,
            clientCancellations: normalizarAnioCompleto(data.clientCancellations) as any,
            paymentsCollected: normalizarAnioCompleto(data.paymentsCollected) as any,
            networkStatus: data.networkStatus,
          });
        }
      } catch (error) {
        console.error('Error cargando datos de Prisma:', error);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadData();

    // Consultar cambios en la base de datos cada 4 segundos
    const interval = setInterval(loadData, 4000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return { metrics, chartsData, loading };
}