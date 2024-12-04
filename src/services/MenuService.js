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

  MenuSeleccionado(Menu) {
    return axios.get(`${Base_URL}getMenuSeleccionado/${Menu}`);
  }

  // Crear un nuevo Combo
  CrearMenu(Menu) {
    return axios.post(`${Base_URL}GuardarMenu/`,JSON.stringify(Menu));
  }

  

  DetalleMenu(Menu) {
    return axios.post(`${Base_URL}DetalleMenu/`,JSON.stringify(Menu));
  }

  ActualizarMenu(Menu) {
    console.log(Menu);
    return axios.post(`${Base_URL}ActualizarMenu/`,JSON.stringify(Menu));
  }

}

export default new MenuService();

