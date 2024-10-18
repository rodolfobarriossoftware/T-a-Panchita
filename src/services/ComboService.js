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
}

export default new ComboService();
