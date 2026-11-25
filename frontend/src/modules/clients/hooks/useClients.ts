import { useState, useEffect, useCallback } from 'react';
import type { ActiveClient } from '../types/client.types';
import { clientService } from '../services/clientServices';

/*Custom Hook para gestionar el ciclo de vida de la lectura de datos HTTP. Encargado de solicitar, almacenar y actualizar la lista de clientes desde el servidor.
 - Objeto con la lista de clientes, el estado de carga y la función para recargar.*/
export const useClients = () => {
  // Estado local para almacenar el listado de clientes
  const [clients, setClients] = useState<ActiveClient[]>([]);
  // Estado de bandera para mostrar/ocultar indicadores de carga (loading)
  const [loading, setLoading] = useState<boolean>(true);
  /*Realiza la petición asíncrona a la API para refrescar el listado de clientes. Utiliza useCallback para evitar recrear la función en cada render.
   */
  const loadClients = useCallback(() => {
    setLoading(true);
    clientService.getClients()
      .then((data) => {
        setClients(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error al cargar la lista de clientes desde la API:', err);
        setLoading(false);
      });
  }, []);

  // Efecto que dispara la carga inicial al montar el hook
  useEffect(() => {
    loadClients();
  }, [loadClients]);

  return { 
    clients, 
    loading, 
    reloadClients: loadClients 
  };
};