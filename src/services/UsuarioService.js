import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "usuario/";

class UsuarioService {
  getUsuarios() {
    return axios.get(Base_URL);
  }


  getUsuarioID(UsuarioID) {
    return axios.get(`${Base_URL}getUsuario/${UsuarioID}`);
  }

  getUsuarioPorFactura(Idfactura) {
    return axios.get(`${Base_URL}getUsuarioPorFactura/${Idfactura}`);
  }

}

export default new UsuarioService();