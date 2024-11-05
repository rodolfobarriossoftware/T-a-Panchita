import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "categoria/";

class CategoriaService {
  // Obtener lista de Categoria
  getCategoria() {
    return axios.get(Base_URL);
  }

  // Obtener Categoria por ID
  getcategoriaID(CategoriaID) {
    return axios.get(`${Base_URL}get/${CategoriaID}`);
  }

}

export default new CategoriaService();