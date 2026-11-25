import { useMemo } from 'react';
import type{ BarData, ProcessedBajaItem } from '../types';
import { MESES_DEL_ANO } from '../constants/chartConstants';

export const useBarChartBajasData = (rawCollection: BarData[] = []) => {
  return useMemo(() => {
    const chartData: ProcessedBajaItem[] = MESES_DEL_ANO.map((nombreMes) => {
      const coincidencia = rawCollection.find((d) => {
        const textoLabel = String(d.label || d.month || '').toLowerCase();
        return textoLabel.includes(nombreMes.toLowerCase());
      });

      const valorReal = coincidencia ? Number(coincidencia.value ?? 0) : 0;

      return {
        label: nombreMes,
        value: valorReal,
        details: coincidencia?.details || [],
      };
    });

    const totalBajasAnual = chartData.reduce((acc, curr) => acc + curr.value, 0);
    const promedioMensual = totalBajasAnual > 0 ? totalBajasAnual / 12 : 0;
    const valorMaximoReal = Math.max(...chartData.map((item) => item.value), 0);
    const maxValue = valorMaximoReal > 0 ? valorMaximoReal : 1;
    const averageLinePercentage = (promedioMensual / maxValue) * 100;

    return {
      chartData,
      totalBajasAnual,
      promedioMensual,
      valorMaximoReal,
      maxValue,
      averageLinePercentage,
    };
  }, [rawCollection]);
};