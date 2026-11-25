// src/modules/home/HomePage.tsx
import { useHomeData } from './hooks/useHomeData';
import { MetricCard } from './components/MetricCard/MetricCard';
import { RecentActivity } from './components/RecentActivity/RecentActivity';
import { BarChartClientes } from './components/BarChartClientes/BarChartClientes';
import { BarChartBajas } from './components/BarChartBajas/BarChartBajas';
import { LineChartPagos } from './components/LineChartPagos/LineChartPagos';
import { NetworkStatus } from './components/NetworkStatus/NetworkStatus';
import './HomePage.css';

interface HomePageProps {
  onNavigate?: (route: string) => void;
}

export function HomePage(props: HomePageProps) {
  // 1. SIEMPRE LLAMAR A LOS HOOKS AL PRINCIPIO
  const { metrics, chartsData, loading } = useHomeData();

  // 2. DESPUÉS DE LOS HOOKS PUEDES PONER CONDICIONES SI LAS NECESITAS
  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <div>
          <h2 className="dashboard-title" onClick={() => props.onNavigate?.('home')}>
            HOME
          </h2>
        </div>
      </header>

      <div className="metrics-row">
        <MetricCard title="TOTAL CLIENTES" value={loading ? '...' : metrics.totalClients} change="+12% ESTE MES" type="up" />
        <MetricCard title="SERVICIOS ACTIVOS" value={loading ? '...' : metrics.activeServices} change="95% OPERATIVOS" type="up" />
        <MetricCard title="PAGOS PENDIENTES" value={loading ? '...' : metrics.pendingPayments} change="-2% REGISTRADOS" type="down" />
        <MetricCard title="ALERTAS DE RED" value={loading ? '...' : metrics.networkAlerts} change="SISTEMA ESTABLE" type="neutral" />
      </div>

      <div className="dashboard-body">
        <aside className="dashboard-sidebar">
          <RecentActivity />
        </aside>

        <main className="dashboard-main-charts">
          <div className="charts-grid-2x2">
            <BarChartClientes data={chartsData.clientRegistrations} loading={loading} />
            <BarChartBajas data={chartsData.clientCancellations} loading={loading} />
            <LineChartPagos data={chartsData.paymentsCollected} loading={loading} />
            <NetworkStatus data={chartsData.networkStatus} loading={loading} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default HomePage;