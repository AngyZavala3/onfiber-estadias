import React from 'react';
import './ChartHeader.css';

interface ChartHeaderProps {
  title: string;
  onOpenModal: () => void;
}

export const ChartHeader: React.FC<ChartHeaderProps> = ({ title, onOpenModal }) => {
  return (
    <div className="barchart-bajas-header">
      <span className="barchart-bajas-title">{title}</span>
      <button className="barchart-bajas-btn-desglose" onClick={onOpenModal}>
        Ver Desglose
      </button>
    </div>
  );
};