import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Paper, CircularProgress, Box } from '@mui/material';
import FacturaEService from '../../services/FacturaEService';
import UsuarioService from '../../services/UsuarioService';

const FacturaDetalle = () => {
  const routeParams = useParams(); // Captura el idFactura desde la URL
  const [detalleFactura, setDetalleFactura] = useState([]);
  const [informacionUsuario, setInformacionUsuario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetalleFactura = async () => {
      try {
        const response = await FacturaEService.MostrarDetalle(routeParams.id);
        setDetalleFactura(response.data);
      } catch (error) {
        setError('Error al cargar los datos de la factura.');
      }
    };

    const fetchInformacionUsuario = async () => {
      try {
        const response = await UsuarioService.getUsuarioPorFactura(routeParams.id);
        setInformacionUsuario(response.data[0]); // Se asume que es un arreglo y tomamos el primer elemento
      } catch (error) {
        setError('Error al cargar los datos del cliente.');
      }
    };

    const fetchData = async () => {
      setLoading(true);
      await Promise.all([fetchDetalleFactura(), fetchInformacionUsuario()]);
      setLoading(false);
    };

    fetchData();
  }, [routeParams]);

  if (loading) {
    return <CircularProgress style={{ display: 'block', margin: 'auto', marginTop: '20px' }} />;
  }

  if (error) {
    return <Typography color="error" align="center">{error}</Typography>;
  }

  const totalSinImpuestos = detalleFactura[0]?.TotalSinImpuestos || "0.00";
  const totalConImpuesto = detalleFactura[0]?.TotalConImpuesto || "0.00";

  return (
    <Box sx={{ maxWidth: 800, margin: 'auto', mt: 4 }}>
      {informacionUsuario && (
        <Paper sx={{ padding: 2, marginBottom: 3 }}>
          <Typography variant="h5"><strong>Información del Cliente</strong></Typography>
          <Typography variant="body1"><strong>Nombre:</strong> {`${informacionUsuario.Nombre} ${informacionUsuario.PrimerApellido} ${informacionUsuario.SegundoApellido}`}</Typography>
          <Typography variant="body1"><strong>Correo:</strong> {informacionUsuario.Correo}</Typography>
          <Typography variant="body1"><strong>Dirección:</strong> {informacionUsuario.DireccionDomicilio}</Typography>
        </Paper>
      )}
      <TableContainer component={Paper}>
        <Typography variant="h4" align="center" gutterBottom>
          Detalle de la Factura
        </Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Nombre</strong></TableCell>
              <TableCell align="right"><strong>Cantidad</strong></TableCell>
              <TableCell align="right"><strong>Subtotal</strong></TableCell>
              <TableCell align="right"><strong>Impuesto</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {detalleFactura.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.Nombre}</TableCell>
                <TableCell align="right">{item.Cantidad}</TableCell>
                <TableCell align="right">₡{parseFloat(item.Subtotal).toFixed(2)}</TableCell>
                <TableCell align="right">₡{parseFloat(item.Impuesto).toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div style={{ textAlign: 'right', marginTop: '20px', padding: '20px' }}>
          <Typography variant="h6">
            <strong>Total sin Impuestos:</strong> ₡{parseFloat(totalSinImpuestos).toFixed(2)}
          </Typography>
          <Typography variant="h5" color="primary">
            <strong>Total con Impuestos:</strong> ₡{parseFloat(totalConImpuesto).toFixed(2)}
          </Typography>
        </div>
      </TableContainer>
    </Box>
  );
};

export default FacturaDetalle;
