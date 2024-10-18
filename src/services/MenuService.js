import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "menu/";

class MenuService {
  // Obtener lista de menús registrados
  getMenuList() {
    return axios.get(Base_URL);
  }

  // Obtener menús inactivos
  getMenuInactivo() {
    return axios.get(`${Base_URL}getMenuInactivo`);
  }

  // Obtener menús completos (incluye productos y combos)
  getMenuCompleto() {
    return axios.get(`${Base_URL}getMenuCompleto`);
  }

}

export default new MenuService();

