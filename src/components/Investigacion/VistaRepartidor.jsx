import React, { useEffect, useState } from 'react';
import FacturaEService from '../../services/FacturaEService';

const FacturaTable = () => {
  const [facturas, setFacturas] = useState([]);

  // Función para obtener todas las facturas
  const cargarFacturas = async () => {
    try {
      const response = await FacturaEService.TodasFacturas();
      setFacturas(response.data); // Actualiza el estado con la lista de facturas
    } catch (error) {
      console.error("Error al cargar las facturas:", error);
    }
  };

  // Función para actualizar el estado de la factura
  const actualizarEstado = async (IdFacturaE) => {
    try {
      const Objeto = { IdFacturaE }; // Solo enviamos el Id de la factura
      await FacturaEService.ActualizarEstadoFactura(Objeto);
      cargarFacturas(); // Recarga la lista de facturas después de actualizar el estado
    } catch (error) {
      console.error("Error al actualizar el estado de la factura:", error);
    }
  };

  // Cargar las facturas cuando se monta el componente
  useEffect(() => {
    cargarFacturas();
  }, []);

  return (
    <div>
      <h2>Vista Repartidor</h2>
      <table border="1" style={{ width: '100%', textAlign: 'center' }}>
        <thead>
          <tr>
            <th>Número de factura</th>
            <th>Nombre del cliente</th>
            <th>Cantidad de productos</th>
            <th>Precio a pagar</th>
            <th>Metodo de Pago</th>
            <th>Estado del pedido</th>
            <th>Botón de cambio de estado</th>
          </tr>
        </thead>
        <tbody>
          {facturas.map((factura) => (
            <tr key={factura.IdFacturaE}>
              <td>{factura.IdFacturaE}</td>
              <td>{factura.IdUsuario}</td>
              <td>{factura.CantidadTotal}</td>
              <td>{factura.PrecioVenta}</td>
              <td>{factura.IdMetodoPago}</td>
              <td>{factura.IdEstado}</td>
              <td>
                <button onClick={() => actualizarEstado(factura.IdFacturaE)}>
                  Cambiar Estado
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FacturaTable;