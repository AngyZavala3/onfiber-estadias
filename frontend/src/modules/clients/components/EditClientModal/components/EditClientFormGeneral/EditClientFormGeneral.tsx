// src/modules/clients/components/EditClientModal/components/EditClientFormGeneral.tsx
import './EditClientFormGeneral.css';
interface Props {
  fullName: string;
  phone: string;
  address: string;
  onChangeName: (val: string) => void;
  onChangePhone: (val: string) => void;
  onChangeAddress: (val: string) => void;
}

export function EditClientFormGeneral(props: Props) {
  return (
    <div className="bloque-formulario">
      <div className="grupo-input">
        <label>Nombre del Cliente / Razón Social:</label>
        <input
          type="text"
          value={props.fullName}
          onChange={function (e) { props.onChangeName(e.target.value); }}
          required
        />
      </div>

      <div className="fila-doble">
        <div className="grupo-input">
          <label>Teléfono:</label>
          <input
            type="text"
            value={props.phone}
            onChange={function (e) { props.onChangePhone(e.target.value); }}
          />
        </div>

        <div className="grupo-input">
          <label>Domicilio / Dirección:</label>
          <input
            type="text"
            value={props.address}
            onChange={function (e) { props.onChangeAddress(e.target.value); }}
          />
        </div>
      </div>
    </div>
  );
}