// src/modules/clients/components/EditClientModal/components/EditClientFormPlan.tsx
import './EditClientFormPlan.css';
interface Props {
  plan: string;
  status: string;
  ipAddress: string;
  cutoffDay: string;
  onChangePlan: (val: string) => void;
  onChangeStatus: (val: string) => void;
  onChangeIp: (val: string) => void;
  onChangeCutoff: (val: string) => void;
}

export function EditClientFormPlan(props: Props) {
  return (
    <div className="bloque-formulario">
      <div className="fila-doble">
        <div className="grupo-input">
          <label>Plan de Internet (Paquete):</label>
          <select
            value={props.plan}
            onChange={function (e) { props.onChangePlan(e.target.value); }}
          >
            <option value="Fibra 50 Mbps">Fibra 50 Mbps</option>
            <option value="Fibra 100 Mbps">Fibra 100 Mbps</option>
            <option value="Fibra 200 Mbps">Fibra 200 Mbps</option>
            <option value="Fibra 500 Mbps">Fibra 500 Mbps</option>
          </select>
        </div>

        <div className="grupo-input">
          <label>Estado de la Cuenta:</label>
          <select
            value={props.status}
            onChange={function (e) { props.onChangeStatus(e.target.value); }}
          >
            <option value="ACTIVO">ACTIVO</option>
            <option value="SUSPENDIDO">SUSPENDIDO</option>
            <option value="CANCELADO">CANCELADO</option>
          </select>
        </div>
      </div>

      <div className="fila-doble">
        <div className="grupo-input">
          <label>IP Asignada:</label>
          <input
            type="text"
            value={props.ipAddress}
            onChange={function (e) { props.onChangeIp(e.target.value); }}
            placeholder="Ej. 192.168.10.104"
          />
        </div>

        <div className="grupo-input">
          <label>Día de pago y corte:</label>
          <input
            type="number"
            value={props.cutoffDay}
            min="1"
            max="28"
            onChange={(event) => props.onChangeCutoff(event.target.value)}
          />
        </div>
      </div>
    </div>
  );
}