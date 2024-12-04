import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "cocina/";

class CocinaService {
  // Obtener lista de combos
  getCocina() {
    return axios.get(Base_URL);
  }

  //Obtiene todas las facturas menos las de estado entregado
  TodosPedidos() {
    return axios.get(`${Base_URL}TodosPedidos`);
  }

  //Muestra las facturas de un cliente
  MostrarPedidoCliente(IdCliente) {
    return axios.get(`${Base_URL}MostrarPedido/${IdCliente}`);
  }

  //Crear facturas nuevas
  CrearCocina(Objeto) {
    return axios.post(`${Base_URL}CrearCocina/`, JSON.stringify(Objeto));
  }

  //Actualiza los estados de la factura
  ActualizarEstacionCocina(Objeto) {
    return axios.post(`${Base_URL}ActualizarEstacionCocina/`, JSON.stringify(Objeto));
  }

}

export default new CocinaService();

