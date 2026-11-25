// src/modules/payments/PaymentsPage.tsx
import { useEffect, useState } from 'react';
import { PaymentHistoryTable } from './PaymentHistoryTable/PaymentHistoryTable';
import { paymentService } from './api/payment.api';
import { type Payment } from './PaymentHistoryTable/types/types';
import './PaymentsPage.css';

/*Contenedor para la gestión del historial financiero. Se encarga de los datos: solicita el listado de transacciones al `paymentService`, controla los estados de carga y error, y delega el renderizado de los resultados al componente `PaymentHistoryTable`.*/
export const PaymentsPage = () => {
  // Estado local para almacenar la lista completa de pagos
  const [payments, setPayments] = useState<Payment[]>([]);
  // Estado booleano para indicar peticiones HTTP en curso
  const [loading, setLoading] = useState<boolean>(true);
  // Estado para capturar mensajes de error de red o de respuesta del servidor
  const [error, setError] = useState<string | null>(null);
  /*Petición asíncrona para obtener las transacciones registradas en el backend. Restablece los estados de error y carga antes y después de la ejecución.*/
  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await paymentService.getPayments();
      setPayments(data);
    } catch (err: any) {
      console.error('Error obteniendo pagos:', err);
      setError(err.message || 'Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };
  /*Efecto de montaje para ejecutar la carga inicial de datos.*/
  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="payments-page-container">
      {/* Encabezado contextual de la vista */}
      <div className="payments-page-header">
        <div>
          <h2>Historial Financiero y Transacciones</h2>
          <p>Base de datos de las transacciones y pagos registrados.</p>
        </div>
      </div>
      {/* Indicador visual durante la resolución de la petición */}
      {loading && (
        <div className="payments-status-message">
          Cargando transacciones...
        </div>
      )}
      {/* Banner para la presentación de errores de red o servidor */}
      {error && (
        <div className="payments-status-message payments-error">
          {error}
        </div>
      )}
      {/* Renderizado condicional de la tabla tras completarse la carga exitosamente*/}
      {!loading && !error && <PaymentHistoryTable payments={payments} />}
    </div>
  );
};

export default PaymentsPage;