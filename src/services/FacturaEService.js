import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "facturaE/";

class FacturaEService {
  // Obtener lista de combos
  getFacturaE() {
    return axios.get(Base_URL);
  }

  // Obtener Combo por ID
  getFacturaEById(IdFacturaE) {
    return axios.get(`${Base_URL}getFacturaE/${IdFacturaE}`);
  }

  // Crear
  CrearFacturaE(FacturaE) {
    return axios.post(`${Base_URL}crear/`,JSON.stringify(FacturaE));
  }

}

export default new FacturaEService();

