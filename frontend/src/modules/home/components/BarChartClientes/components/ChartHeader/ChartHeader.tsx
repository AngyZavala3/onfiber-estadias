import React from 'react';
import './ChartHeader.css';

interface ChartHeaderProps {
  title: string;
  onOpenModal: () => void;
}

export const ChartHeader: React.FC<ChartHeaderProps> = ({ title, onOpenModal }) => {
  return (
    <div className="barchart-card-header">
      <span className="barchart-card-title">{title}</span>
      <button className="barchart-btn-desglose" onClick={onOpenModal}>
        Ver Desglose
      </button>
    </div>
  );
};