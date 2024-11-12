import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "metodoEntrega/";

class MetodoEntregaService {
  // Obtener lista de combos
  getEntrega() {
    return axios.get(Base_URL);
  }

  // Obtener Combo por ID
  getEntregaID(EntregaId) {
    return axios.get(`${Base_URL}getMetodoEntrega/${EntregaId}`);
  }
}

export default new MetodoEntregaService();
