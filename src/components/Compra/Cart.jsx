import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableFooter from '@mui/material/TableFooter';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveShoppingCartIcon from '@mui/icons-material/RemoveShoppingCart';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import { useCart } from '../../hook/useCart';

CartItem.propTypes = {
  item: PropTypes.object,
  removeItem: PropTypes.func,
};

// Estilo de tabla
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.common.white,
    fontSize: 16,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
  [`&.${tableCellClasses.footer}`]: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    fontSize: 16,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

function CartItem({ item, removeItem }) {
  return (
    <StyledTableRow key={item.id}>
      <StyledTableCell>{item.Imagen}</StyledTableCell>
      <StyledTableCell component="th" scope="row">
        {item.Nombre}
      </StyledTableCell>
      <StyledTableCell>{item.Cantidad}</StyledTableCell>
      <StyledTableCell>&cent;{item.TotalIVA}</StyledTableCell>
      <StyledTableCell>&cent;{item.PrecioVenta}</StyledTableCell>
      <StyledTableCell align="right">
        <Tooltip title={`Borrar ${item.Nombre}`}>
          <IconButton color="warning" onClick={() => removeItem(item)}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </StyledTableCell>
    </StyledTableRow>
  );
}

// Detalle Compra
export function Cart() {
  const { cart, removeItem, cleanCart, getTotal, getIVa } = useCart();

  return (
    <div
      style={{
        backgroundColor: '#f5f5f5', // Fondo blanco tirando a gris
        padding: '20px',
        borderRadius: '8px',
      }}
    >
      {/* Selección del cliente (placeholder para ilustrar el contexto) */}
      <Typography variant="h6" gutterBottom>
        Selección del Cliente
      </Typography>

      {/* Tabla del carrito */}
      <Tooltip title="Desechar Pedido">
        <IconButton
          color="error"
          onClick={() => cleanCart()}
          aria-label="Eliminar"
          sx={{ ml: 'auto' }}
        >
          <RemoveShoppingCartIcon />
        </IconButton>
      </Tooltip>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Imagen</StyledTableCell>
              <StyledTableCell>Nombre</StyledTableCell>
              <StyledTableCell>Cantidad</StyledTableCell>
              <StyledTableCell>IVA</StyledTableCell>
              <StyledTableCell>Venta</StyledTableCell>
              <StyledTableCell align="right">Acciones</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cart.map((row, index) => (
              <CartItem
                key={row.IdProducto || row.IdCombo || index}
                item={row}
                removeItem={() => removeItem(row)}
              />
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <StyledTableCell colSpan={3} align="right">
                <Typography variant="subtitle1" gutterBottom>
                  Total 
                </Typography>
              </StyledTableCell>
              <StyledTableCell>
                <Typography variant="subtitle1" gutterBottom>
                  ₡ {getIVa(cart)}
                </Typography>
              </StyledTableCell>
              <StyledTableCell>
                <Typography variant="subtitle1" gutterBottom>
                  ₡ {getTotal(cart)}
                </Typography>
              </StyledTableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </div>
  );
}
