import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "tarjetas/";

class TarjetasService {
   All() {
    return axios.get(Base_URL);
  }

  
  get(IdTarjeta) {
    return axios.get(`${Base_URL}get/${IdTarjeta}`);
  }

  TarjetaUsuario(IdUsuario) {
    return axios.get(`${Base_URL}TarjetaUsuario/${IdUsuario}`);
  }
}

export default new TarjetasService();