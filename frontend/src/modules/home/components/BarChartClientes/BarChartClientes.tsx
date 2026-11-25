import React, { useState } from 'react';
import type { DataItem } from './types';
import { useBarChartData } from './hooks/useBarChartData';
import { ChartHeader } from './components/ChartHeader/ChartHeader';
import { BarChartSvg } from './components/BarChartSvg/BarChartSvg';
import { DesgloseModal } from './components/DesgloseModal/DesgloseModal';
import './BarChartClientes.css';

interface BarChartClientesProps {
  title?: string;
  data?: DataItem[];
  loading?: boolean;
}

export const BarChartClientes: React.FC<BarChartClientesProps> = ({
  title = "REGISTROS DE CLIENTES POR MES",
  data = [],
  loading = false,
}) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const {
    chartData,
    totalClientesAnual,
    promedioMensual,
    valorMaximoReal,
    maxValue,
    averageLinePercentage,
  } = useBarChartData(data);

  if (loading) {
    return (
      <div className="barchart-card">
        <ChartHeader title={title} onOpenModal={() => {}} />
        <div className="barchart-loading">Cargando datos del servidor...</div>
      </div>
    );
  }

  return (
    <div className="barchart-card">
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
          totalClientesAnual={totalClientesAnual}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default BarChartClientes;