import React, { useEffect, useState } from 'react';
import CocinaService from '../../services/CocinaService';
import Pusher from 'pusher-js';

const PedidoTable = () => {
  const [pedidos, setPedidos] = useState([]);

  const cargarPedidos = async () => {
    try {
      const response = await CocinaService.TodosPedidos();
      setPedidos(response.data);
    } catch (error) {
      console.error("Error al cargar las facturas:", error);
    }
  };

  const actualizarEstacion = async (objeto) => {
    try {
      await CocinaService.ActualizarEstacionCocina(objeto);
      cargarPedidos();
    } catch (error) {
      console.error("Error al actualizar la estación del pedido:", error);
    }
  };

  useEffect(() => {
    const pusher = new Pusher('7a531cbaf07da80a512d', {
      cluster: 'us2',
    });

    const channel = pusher.subscribe('canal-cocinas');

    channel.bind('evento-nueva-cocina', (data) => {
      const { IdCocina, IdEstacion} = data.cocina;

      setPedidos((prevFacturas) =>
        prevFacturas.map((cocina) =>
          cocina.IdCocina === IdCocina
            ? { ...cocina, IdEstacion}
            : cocina
        )
      );
    });

    cargarPedidos();

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Vista Administración de Cocina</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f4f4' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Producto</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Cantidad</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Estación</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.length > 0 ? (
              pedidos.map((cocina) => (
                <tr key={cocina.IdCocina}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cocina.Producto?.Nombre || "Sin producto"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cocina.Cantidad || "Sin cantidad"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cocina.Estacion?.Nombre || "Sin estación"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                    <button
                      onClick={() => actualizarEstacion(cocina)}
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
                      Cambiar Estación
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '10px' }}>
                  No hay pedidos disponibles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PedidoTable;
