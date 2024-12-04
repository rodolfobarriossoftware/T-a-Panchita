import React, { useEffect, useState } from 'react';
import UsuarioService from '../../services/UsuarioService';
import CocinaService from '../../services/CocinaService';
import Pusher from 'pusher-js';

function VistaCocina() {
  const [clientes, setClientes] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    setCargando(true);
    UsuarioService.getUsuarios()
      .then((response) => {
        const clientes = response.data;
        setClientes(clientes);

        if (clientes.length > 0) {
          const primerCliente = clientes[0];
          setClienteSeleccionado(primerCliente.IdUsuario);
          cargarPedidos(primerCliente.IdUsuario);
        }
      })
      .catch((error) => {
        console.error("Error al obtener los clientes:", error);
      })
      .finally(() => setCargando(false));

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

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  const cargarPedidos = (usuarioID) => {
    setCargando(true);
    CocinaService.MostrarPedidoCliente(usuarioID)
      .then((response) => {
        setPedidos(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener los Pedidos:", error);
      })
      .finally(() => setCargando(false));
  };

  const handleClienteChange = (event) => {
    const usuarioID = event.target.value;
    setClienteSeleccionado(usuarioID);
    cargarPedidos(usuarioID);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Vista del Cliente</h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ flex: '1 1 30%', minWidth: '250px' }}>
          <label style={{ fontWeight: 'bold' }}>Lista de clientes:</label>
          <select
            value={clienteSeleccionado || ""}
            onChange={handleClienteChange}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '10px',
              border: '1px solid #ccc',
              borderRadius: '5px',
            }}
            disabled={cargando}
          >
            {clientes.map((cliente) => (
              <option key={cliente.IdUsuario} value={cliente.IdUsuario}>
                {cliente.Nombre} {cliente.PrimerApellido} {cliente.SegundoApellido}
              </option>
            ))}
          </select>
        </div>

        <div style={{ flex: '1 1 65%', minWidth: '500px' }}>
          <h3 style={{ marginBottom: '10px' }}>Pedidos del cliente seleccionado</h3>
          {cargando ? (
            <p>Cargando pedidos...</p>
          ) : pedidos.length > 0 ? (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
              <tr style={{ backgroundColor: '#f4f4f4' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Producto</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Cantidad</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Estación</th>
            </tr>
              </thead>
              <tbody>
                {pedidos.map((cocina) => (
                  <tr key={cocina.IdCocina}>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cocina.Producto?.Nombre || "Sin producto"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cocina.Cantidad || "Sin cantidad"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cocina.Estacion?.Nombre || "Sin estación"}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No hay pedidos para este cliente.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default VistaCocina;






