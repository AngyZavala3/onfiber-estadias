import './PaymentsTable.css';

interface PaymentDetail {
  id?: string | number;
  customerName?: string;
  cliente?: string;
  amount?: number;
  monto?: number;
  date?: string;
  fecha?: string;
}

interface PaymentsTableProps {
  details: PaymentDetail[];
}

export function PaymentsTable({ details = [] }: PaymentsTableProps) {
  return (
    <table className="payments-subtable">
      <thead>
        <tr>
          <th>ID / Cliente</th>
          <th>Fecha</th>
          <th>Monto</th>
        </tr>
      </thead>
      <tbody>
        {details.map((item, idx) => {
          const nombre = item.customerName || item.cliente || 'Cliente';
          const fecha = item.date || item.fecha || '-';
          const monto = item.amount ?? item.monto ?? 0;

          return (
            <tr key={item.id || idx}>
              <td>{nombre}</td>
              <td>{fecha}</td>
              <td>
                ${monto.toLocaleString('es-MX')} MXN
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default PaymentsTable;