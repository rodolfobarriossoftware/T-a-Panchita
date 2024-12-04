import React, { useEffect, useState } from 'react';
import UsuarioService from '../../services/UsuarioService';
import FacturaEService from '../../services/FacturaEService';
import Pusher from 'pusher-js';

function ClienteVista() {
  const [clientes, setClientes] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [facturas, setFacturas] = useState([]);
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
          cargarFacturas(primerCliente.IdUsuario);
        }
      })
      .catch((error) => {
        console.error("Error al obtener los clientes:", error);
      })
      .finally(() => setCargando(false));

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
        )
      );
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  const cargarFacturas = (usuarioID) => {
    setCargando(true);
    FacturaEService.MostrarFacturaCliente(usuarioID)
      .then((response) => {
        setFacturas(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener las facturas:", error);
      })
      .finally(() => setCargando(false));
  };

  const handleClienteChange = (event) => {
    const usuarioID = event.target.value;
    setClienteSeleccionado(usuarioID);
    cargarFacturas(usuarioID);
  };

  const verDetalles = (idFactura) => {
    window.location.href = `/factura/detalle/${idFactura}`;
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
            <p>Cargando facturas...</p>
          ) : facturas.length > 0 ? (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f4f4f4', textAlign: 'left' }}>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Fecha</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Usuario</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Encargado</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Método de entrega</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Método de pago</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Estado</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Mas detalles</th>
                </tr>
              </thead>
              <tbody>
                {facturas.map((factura) => (
                  <tr key={factura.IdFacturaE}>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{factura.Fecha}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    {factura.Cliente?.[0]?.Nombre || "Sin cliente"}
                    </td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{"Kendal Barrios Calderon"}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{factura.Entrega?.Detalle || "Sin detalle"}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{factura.Pago?.Descripcion || "Sin pago"}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{factura.IdEstado || "Sin estado"}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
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
                ))}
              </tbody>
            </table>
          ) : (
            <p>No hay facturas para este cliente.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ClienteVista;
