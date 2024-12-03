import React from 'react';
import { useEffect, useState } from 'react';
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
import ComboService from '../../services/ComboService';
import { Link } from 'react-router-dom';


const Tablacombo = () => {
  const [combos, setCombos] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const navigate = useNavigate(); // Para navegar a otras rutas

  // Cargar los combos
  useEffect(() => {
    ComboService.getCombo()
      .then(response => {
        setCombos(response.data); 
      })
      .catch(error => {
        console.error('Error al cargar los combos:', error);
      });
  }, []);

  // Manejadores para paginación
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Navegar a la página de creación
  const handleCreate = () => {
    navigate('/combo/crearCombo/');
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2 }}>
        <Toolbar>
          <Typography variant="h6" component="div">
            Mantenimientos Combo
          </Typography>
          <Tooltip title="Crear nuevo combo">
            <IconButton color="primary" onClick={handleCreate}>
              <AddIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
        
        <TableContainer>
          <Table aria-label="tabla de combos">
            <TableHead>
              <TableRow>
                <TableCell>Codigo</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Categoria</TableCell>
                <TableCell>Precio</TableCell>
                <TableCell align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {combos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(combo => (
                <TableRow key={combo.IdCombo}>
                  <TableCell>{combo.IdCombo}</TableCell>
                  <TableCell>{combo.Nombre}</TableCell>
                  <TableCell>{combo.Categoria}</TableCell>
                  <TableCell>{combo.PrecioVenta}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Editar">
                    <IconButton
                     component={Link}
                     to={`/combo/ActualizarCombo/${combo.IdCombo}`}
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
          count={combos.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
};

export default Tablacombo;
