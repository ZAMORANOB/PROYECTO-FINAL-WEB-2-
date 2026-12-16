import axios from 'axios'

// Servicio de API usando Axios.
// Carga el catálogo desde un archivo JSON local servido como recurso estático.
// Esto demuestra el consumo HTTP con Axios (GET, manejo de respuesta/errores).
const api = axios.create({
  baseURL: import.meta.env.BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Obtiene la lista de repuestos del catálogo.
 * @returns {Promise<Array>} Array de objetos repuesto
 */
export const getRepuestos = async () => {
  const { data } = await api.get('data/repuestos.json')
  return data
}

export default api
