import { useState } from 'react';
import type { PointCoord } from '../../types';
import './ChartSvg.css';

interface ChartSvgProps {
  pointsCoords: PointCoord[];
  onSelectPoint: (month: string) => void;
}

export function ChartSvg(props: ChartSvgProps) {
  const [puntoHover, setPuntoHover] = useState<number | null>(null);

  const ancho = 500;
  const alto = 200; // Mismo alto que en pagosService
  const margenLeft = 40;
  const yBase = 140; // Línea base del eje $0

  // Calculamos el valor máximo
  let valorMaximo = 1;
  if (props.pointsCoords.length > 0) {
    const valores = props.pointsCoords.map(function (p) {
      return p.value;
    });
    valorMaximo = Math.max(...valores, 1);
  }

  // Armamos la línea de la gráfica
  let puntosPolyline = '';
  for (let i = 0; i < props.pointsCoords.length; i++) {
    const p = props.pointsCoords[i];
    puntosPolyline += p.x + ',' + p.y + ' ';
  }

  return (
    <div className="chart-body">
      <svg viewBox={'0 0 ' + ancho + ' ' + alto} className="line-chart-svg">
        {/* Eje Y y Eje X */}
        <line x1={margenLeft} y1={20} x2={margenLeft} y2={yBase} className="chart-axis" />
        <line x1={margenLeft} y1={yBase} x2={ancho - margenLeft} y2={yBase} className="chart-axis" />

        {/* Etiquetas del eje Y */}
        <text x={margenLeft - 6} y={25} className="chart-label-y">
          ${valorMaximo}
        </text>
        <text x={margenLeft - 6} y={yBase + 4} className="chart-label-y">
          $0
        </text>

        {/* Línea morada principal */}
        <polyline points={puntosPolyline} className="chart-line" />

        {/* Puntos y etiquetas del Eje X */}
        {props.pointsCoords.map(function (p, index) {
          const estaHover = puntoHover === index;

          return (
            <g key={index}>
              {/* Línea guía vertical */}
              <line 
                x1={p.x} 
                y1={yBase} 
                x2={p.x} 
                y2={p.y} 
                className="chart-grid-line" 
              />

              {/* NOMBRE DEL MES (Ahora tiene espacio suficiente entre yBase=140 y alto=200) */}
              <text x={p.x} y={yBase + 25} className="chart-label-x">
                {p.month}
              </text>

              {/* Punto circular */}
              <circle
                cx={p.x}
                cy={p.y}
                r="4.5"
                className="chart-point"
                onMouseEnter={function () {
                  setPuntoHover(index);
                }}
                onMouseLeave={function () {
                  setPuntoHover(null);
                }}
                onClick={function () {
                  props.onSelectPoint(p.month);
                }}
              />

              {/* Tooltip */}
              {estaHover && (
                <g className="chart-tooltip">
                  <rect 
                    x={p.x - 35} 
                    y={p.y - 28} 
                    width="70" 
                    height="20" 
                    rx="4" 
                    className="tooltip-bg" 
                  />
                  <text x={p.x} y={p.y - 14} className="tooltip-text">
                    ${p.value} MXN
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default ChartSvg;