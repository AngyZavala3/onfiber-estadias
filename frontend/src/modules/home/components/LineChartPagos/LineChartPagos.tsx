import { useState } from 'react';
import type { PointData } from './types';
import { sortDataByMonth, calculateChartPoints } from './services/pagosService';
import { ChartHeader } from './components/ChartHeader/ChartHeader';
import { ChartSvg } from './components/ChartSvg/ChartSvg';
import { DesgloseModal } from './components/DesgloseModal/DesgloseModal';
import './LineChartPagos.css';

interface LineChartPagosProps {
  data: PointData[];
  loading?: boolean;
}

export function LineChartPagos(props: LineChartPagosProps) {
  const [mostrarModal, setMostrarModal] = useState<boolean>(false);
  const [mesSeleccionado, setMesSeleccionado] = useState<string | null>(null);

  if (props.loading) {
    return (
      <section className="chart-card">
        <div className="chart-body chart-loading">Cargando...</div>
      </section>
    );
  }

  // Preservemos details intacto
  const datosFormateados = (props.data || []).map((item: any) => ({
    ...item,
    month: item.month || item.label || item.mes || '',
    label: item.label || item.month || item.mes || '',
    value: item.value || 0,
    details: item.details || item.detalles || [],
  }));

  const datosOrdenados = sortDataByMonth(datosFormateados);
  const coordenadas = calculateChartPoints(datosOrdenados);

  const puntosConMes = coordenadas.map(function (punto, index) {
    const datoOriginal = datosOrdenados[index] || {};

    return {
      ...datoOriginal,
      ...punto,
      month: datoOriginal.month || punto.month || ''
    };
  });

  function abrirModal(mes: string | null = null) {
    setMesSeleccionado(mes);
    setMostrarModal(true);
  }

  function cerrarModal() {
    setMostrarModal(false);
  }

  return (
    <section className="chart-card">
      <ChartHeader onOpenModal={function () { abrirModal(null); }} />

      <ChartSvg
        pointsCoords={puntosConMes}
        onSelectPoint={function (mes) {
          abrirModal(mes);
        }}
      />

      {mostrarModal && (
        <DesgloseModal
          data={datosOrdenados}
          initialMonth={mesSeleccionado}
          onClose={cerrarModal}
        />
      )}
    </section>
  );
}

export default LineChartPagos;