import { useState, useEffect } from 'react';

export function useNetworkSimulation(ip: string) {
  const [speed, setSpeed] = useState(0);
  const [ping, setPing] = useState(0);
  const [puntos, setPuntos] = useState([15, 22, 18, 45, 82, 35, 20, 28, 65, 40]);

  useEffect(function () {
    if (!ip) {
      setSpeed(0);
      setPing(0);
      return;
    }

    setSpeed(35);
    setPing(15);

    const timer = setInterval(function () {
      const hayConsumo = Math.random() > 0.4;

      // Valores según el consumo
      const nuevaVelocidad = hayConsumo
        ? Math.floor(Math.random() * 47) + 45
        : Math.floor(Math.random() * 25) + 10;

      const nuevoPing = hayConsumo
        ? Math.floor(Math.random() * 8) + 20
        : Math.floor(Math.random() * 4) + 12;

      setSpeed(nuevaVelocidad);
      setPing(nuevoPing);

      // Quita el primer elemento y agrega la nueva velocidad al final
      setPuntos(function (prev) {
        return [...prev.slice(1), nuevaVelocidad];
      });
    }, 1800);

    return function () {
      clearInterval(timer);
    };
  }, [ip]);

  return { speed, ping, puntos };
}