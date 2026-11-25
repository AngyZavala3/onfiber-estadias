
import './NetworkSearch.css';

interface Props {
  query: string;
  listaClientes: any[];
  onSearch: (e: any) => void;
  onSelectCliente: (cliente: any) => void;
}

export function NetworkSearch(props: Props) {
  const query = props.query;
  const listaClientes = props.listaClientes;

  return (
    <div className="buscador-box">
      <input
        type="text"
        value={query}
        onChange={props.onSearch}
        placeholder="Buscar por nombre, contrato o IP..."
      />

      {listaClientes.length > 0 && (
        <div className="lista-desplegable">
          {listaClientes.map(function (cliente) {
            return (
              <div
                key={cliente.id}
                className="item-cliente"
                onClick={function () {
                  props.onSelectCliente(cliente);
                }}
              >
                <b>{cliente.fullName}</b>
                <span className="ip-texto"> ({cliente.ipAddress})</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}