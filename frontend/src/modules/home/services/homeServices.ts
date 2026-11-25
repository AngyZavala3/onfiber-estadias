// src/modules/home/services/homeServices.ts

export interface MonthlyData {
  month: string;
  value: number;
}

export interface NetworkData {
  uptime: number;
  latencyMs: number;
  packetLossPercent: number;
  outagesCount: number;
}

export interface HomeDashboardResponse {
  metrics: {
    totalClients: number;
    activeServices: number;
    pendingPayments: number;
    networkAlerts: number;
  };
  clientRegistrations: MonthlyData[];
  clientCancellations: MonthlyData[];
  paymentsCollected: MonthlyData[];
  networkStatus: NetworkData;
}

export async function fetchHomeChartsData(): Promise<HomeDashboardResponse> {
  const response = await fetch('http://localhost:3001/api/dashboard/charts');
  
  if (!response.ok) {
    throw new Error('Error al obtener datos reales de la base de datos');
  }

  return await response.json();
}