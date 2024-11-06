import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "ingrediente/";

class IngredienteService {
  // Obtener lista de ingredientes
  getIngredientes() {
    return axios.get(Base_URL);
  }

  // Obtener Ingrediente por ID
  getIngredienteID(IngredienteID) {
    return axios.get(`${Base_URL}getIngrediente/${IngredienteID}`);
  }

  // Crear un nuevo Ingrediente
  CrearIngrediente(Ingrediente) {
    return axios.post(`${Base_URL}GuardarIngrediente/`, JSON.stringify(Ingrediente));
  }

  // Actualizar un Ingrediente existente
  ActualizarIngrediente(Ingrediente) {
    return axios.post(`${Base_URL}ActualizarIngrediente/`, JSON.stringify(Ingrediente));
  }
}

export default new IngredienteService();