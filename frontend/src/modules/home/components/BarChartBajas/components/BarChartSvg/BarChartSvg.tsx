import React, { useState } from 'react';
import type{ ProcessedBajaItem } from '../../types';
import './BarChartSvg.css';

interface BarChartSvgProps {
  chartData: ProcessedBajaItem[];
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
    <div className="barchart-bajas-body-container">
      <div className="barchart-bajas-body">
        <div className="barchart-bajas-y-axis">
          <span>{valorMaximoReal}</span>
          <span>0</span>
        </div>

        <div className="barchart-bajas-main-content">
          <div className="barchart-bajas-bars-container">
            {promedioMensual > 0 && (
              <div
                className="barchart-bajas-average-line"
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
                <div key={index} className="barchart-bajas-col">
                  {hoveredIndex === index && (
                    <div className="barchart-bajas-tooltip">
                      {item.value} {item.value === 1 ? 'baja' : 'bajas'}
                    </div>
                  )}

                  <svg
                    className="barchart-bajas-bar-fill"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <rect
                      className="barchart-bajas-bar-rect"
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

          <div className="barchart-bajas-x-axis">
            {chartData.map((item, index) => (
              <span key={index} className="barchart-bajas-month-text">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};