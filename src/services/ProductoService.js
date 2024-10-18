import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "producto/";

class ProductoService {
  // Obtener lista de productos
  getProductos() {
    return axios.get(Base_URL);
  }

  // Obtener producto por ID
  getProductoID(ProductoID) {
    return axios.get(`${Base_URL}getProducto/${ProductoID}`);
  }
}

export default new ProductoService();
