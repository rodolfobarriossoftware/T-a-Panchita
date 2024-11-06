import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "procesoPreparacion/";

class ProcesoPreparacionService {
 // Obtener lista de productos
  getProceso() {
    return axios.get(Base_URL);
  }

  // Obtener producto por ID
  getProcesoID(ProcesoID) {
    return axios.get(`${Base_URL}getProceso/${ProcesoID}`);
  }

  // Crear un nuevo ProcesoPreparacion
  CrearProceso(ProcesoPreparacion) {
    return axios.post(`${Base_URL}GuardarProceso/`,JSON.stringify(ProcesoPreparacion));
  }

  // Crear un nuevo Proceso
  ActualizarProceso(ProcesoPreparacion) {
    return axios.post(`${Base_URL}ActualizarProceso/`,JSON.stringify(ProcesoPreparacion));
  }
}

export default new ProcesoPreparacionService();