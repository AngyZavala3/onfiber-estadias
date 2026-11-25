// src/modules/network/services/networkService.ts

// Función para obtener los datos del cliente desde el servidor backend
export async function fetchNetworkStatus(query: string) {
  try {
    // Si la búsqueda está vacía, usamos 'all' por defecto
    let terminoBusqueda = query.trim();
    if (terminoBusqueda === '') {
      terminoBusqueda = 'all';
    }

    // Hacemos la petición a la API
    const respuesta = await fetch(
      'http://localhost:3001/api/network/status/' + encodeURIComponent(terminoBusqueda)
    );

    // Verificamos si la respuesta del servidor fue correcta
    if (respuesta.ok === false) {
      console.log('Hubo un problema con la respuesta del servidor');
      return null;
    }

    // Convertimos la respuesta a formato JSON y la devolvemos
    const datos = await respuesta.json();
    return datos;

  } catch (error) {
    // Si ocurre un error de conexión o red, lo mostramos en consola
    console.error('Error al conectar con la red:', error);
    return null;
  }
}