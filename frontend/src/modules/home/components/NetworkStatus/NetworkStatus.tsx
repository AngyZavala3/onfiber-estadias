import { useNetworkStatus } from './hooks/useNetworkStatus';
import type { NetworkData } from './services/networkService';
import './NetworkStatus.css';

interface Props {
  data?: NetworkData;
  loading?: boolean;
}

export function NetworkStatus({ data: initialData, loading: initialLoading }: Props) {
  const { data: fetchedData, loading: fetchLoading, error } = useNetworkStatus();

  const data = initialData ?? fetchedData;
  const loading = initialLoading ?? fetchLoading;

  if (loading) {
    return (
      <section className="chart-card">
        <div className="chart-header">
          <span>ESTABILIDAD DE RED (UPTIME %)</span>
        </div>
        <div className="chart-body">Cargando...</div>
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className="chart-card">
        <div className="chart-header">
          <span>ESTABILIDAD DE RED (UPTIME %)</span>
        </div>
        <div className="chart-body" >
          {error || 'Sin datos disponibles'}
        </div>
      </section>
    );
  }

  const isOperative = data.uptime >= 99;

  return (
    <section className="chart-card">
      <div className="chart-header">
        <span>ESTABILIDAD DE RED (UPTIME %)</span>
      </div>
      <div className="chart-body stability-container">
        <div className="stability-gauge">
          <span className="gauge-value">{data.uptime}%</span>
          <span className={`gauge-subtitle ${isOperative ? 'status-ok' : 'status-warning'}`}>
            {isOperative ? 'RED OPERATIVA Y ESTABLE' : 'RED CON INESTABILIDAD'}
          </span>
        </div>
        <div className="stability-metrics">
          <div><span>Latencia Promedio:</span> <strong>{data.latencyMs} ms</strong></div>
          <div><span>Pérdida Paquetes:</span> <strong>{data.packetLossPercent}%</strong></div>
          <div><span>Cortes Registrados:</span> <strong>{data.outagesCount} evento(s)</strong></div>
        </div>
      </div>
    </section>
  );
}

export default NetworkStatus;