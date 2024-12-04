import React, { useEffect, useState } from 'react';
import FacturaEService from '../../services/FacturaEService';
import Pusher from 'pusher-js';

const FacturaTable = () => {
  const [facturas, setFacturas] = useState([]);

  const cargarFacturas = async () => {
    try {
      const response = await FacturaEService.TodasFacturas();
      setFacturas(response.data);
      console.log(response.data); 
    } catch (error) {
      console.error("Error al cargar las facturas:", error);
    }
  };

  const actualizarEstado = async (objeto) => {
    try {
      await FacturaEService.ActualizarEstadoFactura(objeto);
      cargarFacturas();
    } catch (error) {
      console.error("Error al actualizar el estado de la factura:", error);
    }
  };

  const verDetalles = (idFactura) => {
    window.location.href = `/factura/detalle/${idFactura}`;
  };

  useEffect(() => {
    const pusher = new Pusher('7a531cbaf07da80a512d', {
      cluster: 'us2',
    });

    const channel = pusher.subscribe('canal-facturas');

    channel.bind('evento-nueva-factura', (data) => {
      const { IdFacturaE, IdEstado} = data.factura;

      setFacturas((prevFacturas) =>
        prevFacturas.map((factura) =>
          factura.IdFacturaE === IdFacturaE
            ? { ...factura, IdEstado}
            : factura
        ).filter((factura) => factura.IdEstado !== 5)
      );
    });

    cargarFacturas();

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Vista Repartidor</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f4f4' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Fecha</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Usuario</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Encargado</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Método de entrega</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Método de pago</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Estado</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {facturas.length > 0 ? (
              facturas.map((factura) => (
                <tr key={factura.IdFacturaE}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{factura.Fecha}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                  {factura.Cliente?.[0]?.Nombre || "Sin cliente"}
                  </td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{"Nombre del encargado"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{factura.Entrega?.Detalle || "Sin detalle"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{factura.Pago?.Descripcion || "Sin pago"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{factura.Estado?.Nombre || "Sin estado"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                    <button
                      onClick={() => actualizarEstado(factura)}
                      style={{
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        padding: '5px 10px',
                        cursor: 'pointer',
                        marginRight: '10px',
                      }}
                    >
                      Cambiar Estado
                    </button>
                    <button
                      onClick={() => verDetalles(factura.IdFacturaE)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#007BFF',
                      }}
                      title="Ver detalles"
                    >
                      ℹ️
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '10px' }}>
                  No hay facturas disponibles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FacturaTable;
