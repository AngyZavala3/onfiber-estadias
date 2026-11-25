import React from 'react';
import './ClientFileHistory.css';

interface PaymentItem { [key: string]: any; }

export const ClientFileHistory: React.FC<{ history?: PaymentItem[] }> = ({ history }) => {
  const hasItems = Array.isArray(history) && history.length > 0;

  return (
    <section className="history-card">
      <h3 className="section-title">Historial Financiero</h3>
      <table className="printable-table">
        <thead>
          <tr>
            <th>Referencia</th>
            <th>Fecha</th>
            <th>Concepto</th>
            <th className="text-right">Monto</th>
            <th className="text-center">Estado</th>
          </tr>
        </thead>
        <tbody>
          {hasItems ? (
            history.map((p, i) => {
              const reference = p.reference || p.ref || p.id || p.codigo || `PAY-${i + 1}`;
              const date = p.date || p.fecha || p.createdAt || p.created_at || 'N/A';
              const concept = p.concept || p.concepto || p.description || p.detalle || 'Servicio de Internet';
              const amount = p.amount ?? p.monto ?? p.total ?? p.precio ?? 0;
              const status = p.status || p.estado || 'Completado';

              return (
                <tr key={p.id || reference || i}>
                  <td><code className="ref-badge">{reference}</code></td>
                  <td>{String(date).includes('T') ? String(date).split('T')[0] : String(date)}</td>
                  <td>{concept}</td>
                  <td className="text-right amount-cell">
                    ${Number(amount).toFixed(2)} <small>MXN</small>
                  </td>
                  <td className="text-center">
                    <span className={`payment-tag ${String(status).toLowerCase()}`}>
                      {status}
                    </span>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={5} className="empty-history-cell">
                Sin registros de pago detallados en este expediente.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
};