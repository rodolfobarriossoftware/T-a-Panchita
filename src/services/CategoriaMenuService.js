import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "categoriaMenu/";

class CategoriaMenuService {
  // Obtener lista de CategoriaMenu
  getCategoriaMenu() {
    return axios.get(Base_URL);
  }

  // Obtener Categoria por ID
  getCategoriaMenuID(CategoriaID) {
    return axios.get(`${Base_URL}get/${CategoriaID}`);
  }

}

export default new CategoriaMenuService();