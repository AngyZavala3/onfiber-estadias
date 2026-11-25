import { useState, useEffect } from 'react';

// Estructura para los datos del técnico
export interface Technician {
  id: number;
  fullName?: string;
  name?: string;
}

// Hook para consultar los técnicos disponibles cuando abrimos el modal
export const useTechnicians = (isOpen: boolean) => {
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Si el formulario/modal no está abierto, no hacemos la petición
    if (!isOpen) return;

    setLoading(true);

    // Consultamos la API para traer solo a los usuarios con rol TECHNICIAN
    fetch('/api/users?role=TECHNICIAN')
      .then((res) => res.json())
      .then((data) => setTechnicians(Array.isArray(data) ? data : []))
      .catch((err) => console.error('Error al obtener técnicos:', err))
      .finally(() => setLoading(false));
  }, [isOpen]);

  return { technicians, loading };
};