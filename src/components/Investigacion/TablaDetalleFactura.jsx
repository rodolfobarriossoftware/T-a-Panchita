import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Paper, CircularProgress } from '@mui/material';
import FacturaEService from '../../services/FacturaEService';

const FacturaDetalle = () => {
  const { idFactura } = useParams(); // Captura el idFactura desde la URL
  const [detalleFactura, setDetalleFactura] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetalleFactura = async () => {
      try {
        const response = await FacturaEService.MostrarDetalle(idFactura);
        setDetalleFactura(response.data);
      } catch (error) {
        setError('Error al cargar los datos de la factura.', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetalleFactura();
  }, [idFactura]);

  if (loading) {
    return <CircularProgress style={{ display: 'block', margin: 'auto', marginTop: '20px' }} />;
  }

  if (error) {
    return <Typography color="error" align="center">{error}</Typography>;
  }

  const totalSinImpuestos = detalleFactura[0]?.TotalSinImpuestos || "0.00";
  const totalConImpuesto = detalleFactura[0]?.TotalConImpuesto || "0.00";

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 800, margin: 'auto', mt: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Detalle de la Factura
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Nombre</strong></TableCell>
            <TableCell align="right"><strong>Precio</strong></TableCell>
            <TableCell align="right"><strong>Cantidad</strong></TableCell>
            <TableCell align="right"><strong>Subtotal</strong></TableCell>
            <TableCell align="right"><strong>Impuesto</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {detalleFactura.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item.Nombre}</TableCell>
              <TableCell align="right">₡{parseFloat(item.Precio).toFixed(2)}</TableCell>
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
  );
};

export default FacturaDetalle;
