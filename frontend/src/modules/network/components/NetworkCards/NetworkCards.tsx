import './NetworkCards.css';

interface Props {
  speed: number;
  ping: number;
}

export function NetworkCards(props: Props) {
  return (
    <div className="tarjetas">
      <div className="tarjeta">
        <p>ANCHO DE BANDA ACTUAL</p>
        <h3>{props.speed} Mbps</h3>
      </div>

      <div className="tarjeta">
        <p>LATENCIA DE RESPUESTA (PING)</p>
        <h3>{props.ping} ms</h3>
      </div>
    </div>
  );
}