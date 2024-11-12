import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "usuario/";

class UsuarioService {
  // Obtener lista de ingredientes
  getUsuarios() {
    return axios.get(Base_URL);
  }

  // Obtener Ingrediente por ID
  getUsuarioID(UsuarioID) {
    return axios.get(`${Base_URL}getUsuario/${UsuarioID}`);
  }

}

export default new UsuarioService();