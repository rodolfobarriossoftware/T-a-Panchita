import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import ProductoService from '../../services/ProductoService';

const TablaProducto = () => {
  const [productos, setProductos] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const navigate = useNavigate();

  // Cargar los productos
  useEffect(() => {
    ProductoService.getProductos()
      .then(response => {
        setProductos(response.data); 
      })
      .catch(error => {
        console.error('Error al cargar los productos:', error);
      });
  }, []);

  // Manejadores de paginación
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Navegar a la página de creación de producto
  const handleCreate = () => {
    navigate('/producto/crearProducto');
  };

  // Navegar a la página de edición de producto
  const handleEdit = (id) => {
    navigate(`/producto/actualizarProducto/${id}`);  
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2 }}>
        <Toolbar>
          <Typography variant="h6" component="div">
            Mantenimientos Producto
          </Typography>
          <Tooltip title="Crear nuevo producto">
            <IconButton color="primary" onClick={handleCreate}>
              <AddIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
        
        <TableContainer>
          <Table aria-label="tabla de productos">
            <TableHead>
              <TableRow>
                <TableCell>Codigo</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Categoria</TableCell>
                <TableCell>Precio</TableCell>
                <TableCell>Precio Venta</TableCell>
                <TableCell align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {productos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(producto => (
                <TableRow key={producto.IdProducto}>
                  <TableCell>{producto.IdProducto}</TableCell>
                  <TableCell>{producto.Nombre}</TableCell>
                  <TableCell>{producto.Categoria}</TableCell>
                  <TableCell>{producto.Precio}</TableCell>
                  <TableCell>{producto.PrecioVenta}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Editar">
                      <IconButton color="primary" onClick={() => handleEdit(producto.IdProducto)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Eliminar">
                      <IconButton color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={productos.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
};

export default TablaProducto;