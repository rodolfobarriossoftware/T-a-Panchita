import React, { useEffect, useState } from 'react';
import UsuarioService from '../../services/UsuarioService';
import FacturaEService from '../../services/FacturaEService';
import Pusher from 'pusher-js';

function ClienteVista() {
  const [clientes, setClientes] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [facturas, setFacturas] = useState([]);
  const [cargando, setCargando] = useState(false);

  // Obtener la lista de clientes al cargar el componente
  useEffect(() => {
    setCargando(true);
    UsuarioService.getUsuarios()
      .then((response) => {
        const clientes = response.data;
        setClientes(clientes);
        
        // Seleccionar automáticamente el primer cliente si existe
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

    // Configuración de Pusher para escuchar eventos
    const pusher = new Pusher('7a531cbaf07da80a512d', {
      cluster: 'us2',
    });

    const channel = pusher.subscribe('canal-facturas');

    // Escuchar el evento de actualización de factura
    channel.bind('evento-nueva-factura', (data) => {
      // Actualizamos las facturas en tiempo real
      const { IdFacturaE, IdEstado } = data.factura;

      setFacturas((prevFacturas) => 
        prevFacturas.map((factura) =>
          factura.IdFacturaE === IdFacturaE
            ? { ...factura, IdEstado } // Actualiza la factura con la nueva información
            : factura // Deja las demás facturas sin cambios
        )
      );
    });


    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  // Función para cargar las facturas de un cliente seleccionado
  const cargarFacturas = (usuarioID) => {
    setCargando(true);
    FacturaEService.MostrarFacturaCliente(usuarioID)
      .then((response) => {
        console.log("Facturas recibidas:", response.data); 
        setFacturas(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener las facturas:", error);
      })
      .finally(() => setCargando(false));
  };

  // Manejar el cambio de cliente seleccionado
  const handleClienteChange = (event) => {
    const usuarioID = event.target.value;
    setClienteSeleccionado(usuarioID);
    cargarFacturas(usuarioID);
  };

  return (
    <div style={{ border: '1px solid black', padding: '20px', width: '80%', margin: 'auto' }}>
      <h2>Vista del Cliente</h2>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        
        {/* Sección de lista de clientes */}
        <div style={{ width: '30%' }}>
          <label>Lista de clientes:</label>
          <select
            value={clienteSeleccionado || ""}
            onChange={handleClienteChange}
            style={{ display: 'block', margin: '10px 0', padding: '5px', width: '100%' }}
            disabled={cargando}
          >
            {clientes.map((cliente) => (
              <option key={cliente.IdUsuario} value={cliente.IdUsuario}>
                {cliente.Nombre} {cliente.PrimerApellido} {cliente.SegundoApellido}
              </option>
            ))}
          </select>
        </div>
        
        {/* Sección de lista de pedidos */}
        <div style={{ width: '65%', border: '1px solid black', padding: '10px' }}>
          <h3>Lista de los pedidos del cliente seleccionado, con su estado</h3>
          {cargando ? (
            <p>Cargando facturas...</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th>Factura</th>
                  <th>Fecha</th>
                  <th>Usuario</th>
                  <th>Entrega</th>
                  <th>Metodo de Pago</th>
                  <th>Precio de Venta</th>
                  <th>Estado</th>
                  <th>Cantidad Total</th>
                </tr>
              </thead>
              <tbody>
                {facturas.length > 0 ? (
                  facturas.map((factura, index) => (
                    <tr key={index}>
                      <td>{factura.IdFacturaE}</td>
                      <td>{factura.Fecha}</td>
                      <td>{factura.IdUsuario}</td>
                      <td>{factura.IdCategoriaEntrega}</td>
                      <td>{factura.IdMetodoPago}</td>
                      <td>{factura.PrecioVenta}</td>
                      <td>{factura.IdEstado}</td>
                      <td>{factura.CantidadTotal}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8">No hay facturas para este cliente.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default ClienteVista;
