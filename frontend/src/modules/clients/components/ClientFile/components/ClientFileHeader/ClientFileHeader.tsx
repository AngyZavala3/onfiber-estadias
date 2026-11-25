import React from 'react';
import './ClientFileHeader.css';

interface ClientFileHeaderProps {
  contract: string;
  onClose: () => void;
}

export const ClientFileHeader: React.FC<ClientFileHeaderProps> = ({ contract, onClose }) => {
  return (
    <>
      <div className="modal-actions no-print">
        <button 
          type="button" 
          className="btn-print" 
          onClick={(e) => { e.stopPropagation(); window.print(); }}
        >
          🖨️ Imprimir Expediente
        </button>
        <button type="button" className="btn-close" onClick={onClose}>✕</button>
      </div>

      <header className="document-header">
        <div>
          <h1 className="brand-title">ISP Support Dashboard</h1>
          <p className="document-subtitle">Expediente Oficial del Cliente</p>
        </div>
        <div className="document-meta">
          <span className="meta-badge"><strong>Contrato:</strong> {contract}</span>
          <span className="meta-badge"><strong>Emisión:</strong> {new Date().toLocaleDateString('es-MX')}</span>
        </div>
      </header>

      <div className="header-divider" />
    </>
  );
};