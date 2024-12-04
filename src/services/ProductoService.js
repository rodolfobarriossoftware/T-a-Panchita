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

   // Crear un nuevo Producto
   CrearProducto(Producto) {
    return axios.post(`${Base_URL}GuardarProducto/`,JSON.stringify(Producto));
  }

     DetalleProducto(Producto) {
      return axios.post(`${Base_URL}DetalleProducto/`,JSON.stringify(Producto));
    }

    ActualizarProducto(Producto) {
      console.log(Producto);
      return axios.post(`${Base_URL}ActualizarProducto/`,JSON.stringify(Producto));
    }

}

export default new ProductoService();
