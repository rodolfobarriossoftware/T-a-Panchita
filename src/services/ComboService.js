import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "combo/";

class ComboService {
  // Obtener lista de combos
  getCombo() {
    return axios.get(Base_URL);
  }

  // Obtener Combo por ID
  getComboID(ComboID) {
    return axios.get(`${Base_URL}getCombo/${ComboID}`);
  }

  // Crear un nuevo Combo
  CrearCombo(Combo) {
    return axios.post(`${Base_URL}GuardarCombo/`,JSON.stringify(Combo));
  }

  DetalleCombo(Combo) {
    return axios.post(`${Base_URL}DetalleCombo/`,JSON.stringify(Combo));
  }

  ActualizarCombo(Combo) {
    console.log(Combo)
    return axios.post(`${Base_URL}ActualizarCombo/`,JSON.stringify(Combo));
  }

}

export default new ComboService();
