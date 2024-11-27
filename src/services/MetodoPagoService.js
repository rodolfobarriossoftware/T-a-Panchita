import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "metodoPago/";

class MetodoPagoService {
  getPago() {
    return axios.get(Base_URL);
  }

  
  getPagoID(Id) {
    return axios.get(`${Base_URL}get/${Id}`);
  }
}

export default new MetodoPagoService();