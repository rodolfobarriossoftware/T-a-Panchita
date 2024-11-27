import axios from "axios";
const Base_URL = import.meta.env.VITE_BASE_URL + "facturaE/";

class FacturaEService {
  // Obtener lista de combos
  getFacturaE() {
    return axios.get(Base_URL);
  }

  //Obtiene todas las facturas menos las de estado entregado
  TodasFacturas() {
    return axios.get(`${Base_URL}TodasFacturas`);
  }
  //Muestra el detalle de las factura
  MostrarDetalle(Idfactura) {
    return axios.get(`${Base_URL}getDetalleFactura/${Idfactura}`);
  }

  //Muestra las facturas de un cliente
  MostrarFacturaCliente(IdCliente) {
    return axios.get(`${Base_URL}MostrarFacturaCliente/${IdCliente}`);
  }

  //Crear facturas nuevas
  CrearFactura(Objeto) {
    return axios.post(`${Base_URL}CrearFactura/`, JSON.stringify(Objeto));
  }

  //Actualiza los estados de la factura
  ActualizarEstadoFactura(Objeto) {
    return axios.post(`${Base_URL}ActualizarEstadoFactura/`, JSON.stringify(Objeto));
  }

}

export default new FacturaEService();

