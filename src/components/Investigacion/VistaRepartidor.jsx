import React, { useEffect, useState } from 'react';
import FacturaEService from '../../services/FacturaEService';
import Pusher from 'pusher-js';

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
  const actualizarEstado = async (objeto) => {
    try {
      await FacturaEService.ActualizarEstadoFactura(objeto);
      cargarFacturas(); // Recargar facturas después de actualizar el estado
    } catch (error) {
      console.error("Error al actualizar el estado de la factura:", error);
    }
  };

  // Configuración de Pusher para escuchar eventos en tiempo real
  useEffect(() => {
    // Configuración de Pusher
    const pusher = new Pusher('7a531cbaf07da80a512d', {
      cluster: 'us2',
    });

    // Suscribirse al canal donde se emiten los eventos
    const channel = pusher.subscribe('canal-facturas');

    // Escuchar el evento de cambio de estado
    channel.bind('evento-nueva-factura', (data) => {
      const { IdFacturaE, IdEstado } = data.factura;
    
      setFacturas((prevFacturas) => 
        prevFacturas
          .map((factura) =>
            factura.IdFacturaE === IdFacturaE
              ? { ...factura, IdEstado } // Actualiza la factura
              : factura
          )
          .filter((factura) => factura.IdEstado !== 5) // Elimina las facturas con IdEstado 5
      );
    });

    // Cargar las facturas al cargar el componente
    cargarFacturas();

    // Limpiar la suscripción de Pusher al desmontar el componente
    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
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
                <button onClick={() => actualizarEstado(factura)}>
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
