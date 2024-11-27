import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "contador";

class ContadorService {
    
    Conteo() {
    return axios.get(`${Base_URL}/conteo`);
  }

}

export default new ContadorService();