import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "estacion/";

class EstacionService {
  // Obtener la lista de estaciones
  getEstaciones() {
    return axios.get(Base_URL);
  }

  // Obtener estación por ID
  getEstacionByID(estacionID) {
    return axios.get(`${Base_URL}getEstacion/${estacionID}`);
  }

  // Listar procesos de preparación
  listarProcesosPreparacion() {
    return axios.get(`${Base_URL}listarProcesosPreparacion`);
  }

  // Obtener detalle del proceso de preparación por ID
  obtenerDetalleProceso(procesoID) {
    return axios.get(`${Base_URL}obtenerDetalleProceso/${procesoID}`);
  }

}

export default new EstacionService();
