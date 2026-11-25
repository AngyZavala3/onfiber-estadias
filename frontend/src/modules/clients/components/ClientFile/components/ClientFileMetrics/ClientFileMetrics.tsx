// src/modules/clients/components/ClientFile/components/ClientFileMetrics/ClientFileMetrics.tsx
import './ClientFileMetrics.css';
interface Props {
  speed: number;
  ping: number;
}

export function ClientFileMetrics(props: Props) {
  return (
    <div className="seccion-expediente">
      <h4 className="titulo-seccion">ESTADO Y MÉTRICAS DE RED</h4>
      <div className="grid-metricas">
        <div className="tarjeta-metrica">
          <span>ANCHO DE BANDA ACTUAL</span>
          <strong>{props.speed} Mbps</strong>
        </div>
        <div className="tarjeta-metrica">
          <span>LATENCIA (PING)</span>
          <strong>{props.ping} ms</strong>
        </div>
      </div>
    </div>
  );
}