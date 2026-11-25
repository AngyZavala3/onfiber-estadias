// src/modules/home/components/NetworkStatus/services/networkService.ts
export interface NetworkData {
  uptime: number;
  latencyMs: number;
  packetLossPercent: number;
  outagesCount: number;
}

export const fetchNetworkStatus = async (): Promise<NetworkData> => {
  // Ruta exacta configurada en tu HomeController
  const response = await fetch('http://localhost:3001/api/dashboard/charts'); 

  if (!response.ok) {
    throw new Error(`Error al obtener datos del servidor (${response.status})`);
  }

  const data = await response.json();
  
  // Extraemos únicamente la clave networkStatus calculada por getHomeDashboardData()
  return data.networkStatus;
};