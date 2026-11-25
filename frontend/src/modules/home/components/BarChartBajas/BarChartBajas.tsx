import React, { useState } from 'react';
import type { BarData } from './types';
import { useBarChartBajasData } from './hooks/useBarChartBajasData';
import { ChartHeader } from './components/ChartHeader/ChartHeader';
import { BarChartSvg } from './components/BarChartSvg/BarChartSvg';
import { DesgloseModal } from './components/DesgloseModal/DesgloseModal';
import './BarChartBajas.css';

interface Props {
  title?: string;
  data?: BarData[];
  loading?: boolean;
}

export const BarChartBajas: React.FC<Props> = ({
  title = "CANCELACIONES / BAJAS POR MES",
  data = [],
  loading = false,
}) => {
  const [showModal, setShowModal] = useState<boolean>(false);

  const {
    chartData,
    totalBajasAnual,
    promedioMensual,
    valorMaximoReal,
    maxValue,
    averageLinePercentage,
  } = useBarChartBajasData(data);

  if (loading) {
    return (
      <div className="barchart-bajas-card">
        <ChartHeader title={title} onOpenModal={() => {}} />
        <div className="barchart-bajas-loading">Cargando datos...</div>
      </div>
    );
  }

  return (
    <div className="barchart-bajas-card">
      <ChartHeader title={title} onOpenModal={() => setShowModal(true)} />

      <BarChartSvg
        chartData={chartData}
        valorMaximoReal={valorMaximoReal}
        maxValue={maxValue}
        promedioMensual={promedioMensual}
        averageLinePercentage={averageLinePercentage}
      />

      {showModal && (
        <DesgloseModal
          chartData={chartData}
          totalBajasAnual={totalBajasAnual}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default BarChartBajas;