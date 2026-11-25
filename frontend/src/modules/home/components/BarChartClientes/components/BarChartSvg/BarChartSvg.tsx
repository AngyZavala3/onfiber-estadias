import React, { useState } from 'react';
import type{ ProcessedChartItem } from '../../types';
import './BarChartSvg.css';

interface BarChartSvgProps {
  chartData: ProcessedChartItem[];
  valorMaximoReal: number;
  maxValue: number;
  promedioMensual: number;
  averageLinePercentage: number;
}

export const BarChartSvg: React.FC<BarChartSvgProps> = ({
  chartData,
  valorMaximoReal,
  maxValue,
  promedioMensual,
  averageLinePercentage,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="barchart-body-container">
      <div className="barchart-body">
        <div className="barchart-y-axis">
          <span>{valorMaximoReal}</span>
          <span>0</span>
        </div>

        <div className="barchart-main-content">
          <div className="barchart-bars-container">
            {promedioMensual > 0 && (
              <div
                className="barchart-average-line"
                aria-hidden="true"
              >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="0" x2="100" y1={100 - averageLinePercentage} y2={100 - averageLinePercentage} />
                </svg>
              </div>
            )}

            {chartData.map((item, index) => {
              const heightPercentage = (item.value / maxValue) * 100;

              return (
                <div key={index} className="barchart-col">
                  {hoveredIndex === index && (
                    <div className="barchart-tooltip">
                      {item.value} {item.value === 1 ? 'cliente' : 'clientes'}
                    </div>
                  )}

                  <svg
                    className="barchart-bar-fill"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <rect
                      className="barchart-bar-rect"
                      x="0"
                      y={100 - heightPercentage}
                      width="100"
                      height={heightPercentage}
                    />
                  </svg>
                </div>
              );
            })}
          </div>

          <div className="barchart-x-axis">
            {chartData.map((item, index) => (
              <span key={index} className="barchart-month-text">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};