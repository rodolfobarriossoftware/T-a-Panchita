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
import MenuService from '../../services/MenuService';

const TablaMenu = () => {
  const [menus, setMenus] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const navigate = useNavigate(); // Para navegar a otras rutas

  // Cargar los menús
  useEffect(() => {
    MenuService.getMenuList()
      .then(response => {
        setMenus(response.data);
      })
      .catch(error => {
        console.error('Error al cargar los menús:', error);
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
    navigate('/menu/crearMenu/');
  };

  // Navegar a la página de edición
  const handleEdit = (codigo) => {
    navigate(`/menu/actualizarMenu/${codigo}`);
  };  

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2 }}>
        <Toolbar>
          <Typography variant="h6" component="div">
            Mantenimiento de Menús
          </Typography>
          <Tooltip title="Crear nuevo menú">
            <IconButton color="primary" onClick={handleCreate}>
              <AddIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>

        <TableContainer>
          <Table aria-label="tabla de menús">
            <TableHead>
              <TableRow>
                <TableCell>Código</TableCell>
                <TableCell>Fecha de Inicio</TableCell>
                <TableCell>Fecha de Finalización</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell align="center">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {menus.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(menu => (
                <TableRow key={menu.Codigo}>
                  <TableCell>{menu.Codigo}</TableCell>
                  <TableCell>{menu.FechaInicio}</TableCell>
                  <TableCell>{menu.FechaFinal}</TableCell>
                  <TableCell>{menu.CategoriaNombre}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Editar">
                      <IconButton color="primary" onClick={() => handleEdit(menu.Codigo)}>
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
          count={menus.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
};

export default TablaMenu;
