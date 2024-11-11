import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "procesoPreparacion/";

class ProcesoService {
 // Obtener lista de todos los procesos Preparacion y sus Productos
  TodosProcesosPreparacionProducto() {
    return axios.get(`${Base_URL}TodosProcesosPreparacion`);
  }

  // Obtener producto por ID
  getProcesoID(ProcesoID) {
    return axios.get(`${Base_URL}getProceso/${ProcesoID}`);
  }

  // Crear un nuevo ProcesoPreparacion
  CrearProceso(proceso) {
    return axios.post(`${Base_URL}GuardarProceso/`,JSON.stringify(proceso));
  }

  // Crear un nuevo Proceso
  ActualizarProceso(proceso) {
    return axios.post(`${Base_URL}ActualizarProceso/`,JSON.stringify(proceso));
  }
}

export default new ProcesoService();