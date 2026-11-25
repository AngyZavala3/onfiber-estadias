import React from 'react';
import './NetworkChart.css';

interface NetworkChartProps {
  ip: string;
  puntos: number[];
}

export const NetworkChart: React.FC<NetworkChartProps> = ({ ip, puntos }) => {
  // Lógica simple para calcular posiciones
  const obtenerX = (index: number) => 35 + index * (455 / (puntos.length - 1));
  const obtenerY = (valor: number) => 110 - (valor / 100) * 95;

  // Construcción manual de la línea del gráfico
  let linea = '';
  puntos.forEach((valor, i) => {
    const x = obtenerX(i);
    const y = obtenerY(valor);
    if (i === 0) {
      linea += `M ${x} ${y}`;
    } else {
      linea += ` L ${x} ${y}`;
    }
  });

  const areaRelleno = `${linea} L 490 110 L 35 110 Z`;

  return (
    <div className="panel-grafica">
      <div className="grafica-header">
        <h4>TRÁFICO DE RED EN TIEMPO REAL</h4>
        <span className={ip ? 'live-tag' : 'off-tag'}>
          {ip ? '● EN VIVO' : 'ESPERANDO CLIENTE'}
        </span>
      </div>

      <div className="svg-container">
        <svg viewBox="0 0 500 130" className="svg-chart">
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0.0" />
            </linearGradient>d
          </defs>

          {/* Líneas de la cuadrícula */}
          <line x1="35" y1="15" x2="490" y2="15" className="linea-punteada" />
          <line x1="35" y1="62" x2="490" y2="62" className="linea-punteada" />
          <line x1="35" y1="110" x2="490" y2="110" className="linea-eje" />

          {/* Eje Y */}
          <line x1="35" y1="15" x2="35" y2="110" className="linea-eje" />

          {/* Textos del Eje Y */}
          <text x="30" y="18" className="eje-texto texto-derecha">100M</text>
          <text x="30" y="65" className="eje-texto texto-derecha">50M</text>
          <text x="30" y="113" className="eje-texto texto-derecha">0M</text>

          {/* Textos del Eje X */}
          <text x="35" y="125" className="eje-texto texto-izquierda">-18s</text>
          <text x="262" y="125" className="eje-texto texto-centro">-8s</text>
          <text x="490" y="125" className="eje-texto texto-derecha">Ahora</text>

          {/* Gráfica: Sombra y Línea */}
          <path d={areaRelleno} className="area-sombra" />
          <path d={linea} className="linea-grafica" />

          {/* Puntos */}
          {puntos.map((valor, idx) => (
            <circle
              key={idx}
              cx={obtenerX(idx)}
              cy={obtenerY(valor)}
              r="3.5"
              className="punto-grafica"
            />
          ))}
        </svg>
      </div>
    </div>
  );
};