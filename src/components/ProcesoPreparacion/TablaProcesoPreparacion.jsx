import React, { useEffect, useState } from 'react';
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
import { Link } from 'react-router-dom';
import ProcesoPreparacionService from '../../services/ProcesoPreparacionService';


const TablaProcesoPreparacion = () => {
  const [procesos, setProcesos] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const defaultImage = 'path/to/default-image.jpg'; 

  // Cargar los procesos
  useEffect(() => {
    ProcesoPreparacionService.TodosProcesosPreparacionProducto()
      .then(response => {
        setProcesos(response.data);
      })
      .catch(error => {
        console.error('Error al cargar los procesos:', error);
      });
  }, []);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2 }}>
        <Toolbar>
          <Typography variant="h6" component="div">
            Mantenimientos Proceso de Preparación
          </Typography>
        </Toolbar>

        <TableContainer>
          <Table aria-label="tabla de procesos de preparación">
            <TableHead>
              <TableRow>
                <TableCell>Foto</TableCell>
                <TableCell>Producto </TableCell>
                <TableCell>Estaciones</TableCell>
                <TableCell align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {procesos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(proceso => (
                <TableRow key={proceso.IdProducto}>
                  <TableCell>
                    {proceso.Foto ? (
                      <img
                        src={`${BASE_URL}/${proceso.Foto}`}
                        alt={proceso.Producto}
                        style={{ width: 100, height: 100, objectFit: 'cover' }}
                      />
                    ) : (
                      <img
                        src={defaultImage}
                        alt="Imagen por defecto"
                        style={{ width: 50, height: 50, objectFit: 'cover' }}
                      />
                    )}
                  </TableCell>
                  <TableCell>{proceso.Producto}</TableCell>
                  <TableCell>{proceso.CantidadEstaciones}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Editar">
                    <IconButton
                     component={Link}
                     to={`/procesoPreparacion/Actualizar/${proceso.IdProducto}`}
                     aria-label="Editar"
                    >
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
          count={procesos.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
};

export default TablaProcesoPreparacion;
