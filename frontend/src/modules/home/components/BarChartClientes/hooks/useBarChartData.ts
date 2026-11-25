import { useMemo } from 'react';
import type{ DataItem, ProcessedChartItem } from '../types';
import { MESES_DEL_ANO } from '../constants/chartConstants';

export const useBarChartData = (rawCollection: DataItem[] = []) => {
  return useMemo(() => {
    const chartData: ProcessedChartItem[] = MESES_DEL_ANO.map((nombreMes) => {
      const coincidencia = rawCollection.find((d) => {
        const textoLabel = String(d.label || d.month || d.mes || '').toLowerCase();
        return textoLabel.includes(nombreMes.toLowerCase());
      });

      const valorReal = coincidencia
        ? Number(coincidencia.value ?? coincidencia.cantidad ?? coincidencia.total ?? 0)
        : 0;

      const listaClientes = coincidencia
        ? (coincidencia.customers || coincidencia.detalles || coincidencia.clientes || [])
        : [];

      return {
        label: nombreMes,
        value: valorReal,
        customers: listaClientes,
      };
    });

    const totalClientesAnual = chartData.reduce((acc, curr) => acc + curr.value, 0);
    const promedioMensual = totalClientesAnual > 0 ? totalClientesAnual / 12 : 0;
    const valorMaximoReal = Math.max(...chartData.map((item) => item.value), 0);
    const maxValue = valorMaximoReal > 0 ? valorMaximoReal : 1;
    const averageLinePercentage = (promedioMensual / maxValue) * 100;

    return {
      chartData,
      totalClientesAnual,
      promedioMensual,
      valorMaximoReal,
      maxValue,
      averageLinePercentage,
    };
  }, [rawCollection]);
};