import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ProductoService from '../../services/ProductoService';

export function ActualizarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [ingredientes, setIngredientes] = useState([]);
  const [nuevoIngrediente, setNuevoIngrediente] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('info');

  useEffect(() => {
    ProductoService.getProductoID(id)
      .then((response) => {
        setProducto(response.data.Producto);
        setIngredientes(response.data.Ingredientes || []);
      })
      .catch((error) => {
        console.error('Error al cargar el producto:', error);
      });
  }, [id]);

  const handleGuardar = async () => {
    const datosActualizados = {
      ...producto,
      Ingredientes: ingredientes,
    };

    try {
      const response = await ProductoService.ActualizarProducto(datosActualizados);
      if (response.status === 200) {
        setAlertMessage('Producto actualizado exitosamente');
        setAlertSeverity('success');
        setSnackbarOpen(true);

        setTimeout(() => {
          navigate('/productos');
        }, 1000);
      }
    } catch (error) {
      console.error('Error al actualizar el producto:', error);
      setAlertMessage('Hubo un problema al actualizar el producto');
      setAlertSeverity('error');
      setSnackbarOpen(true);
    }
  };

  const handleAgregarIngrediente = () => {
    if (!nuevoIngrediente.trim()) {
      setAlertMessage('El nombre del ingrediente no puede estar vacío');
      setAlertSeverity('warning');
      setSnackbarOpen(true);
      return;
    }

    setIngredientes([...ingredientes, { Nombre: nuevoIngrediente }]);
    setNuevoIngrediente('');
  };

  const handleEliminarIngrediente = (index) => {
    setIngredientes(ingredientes.filter((_, i) => i !== index));
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  if (!producto) return <p>Cargando...</p>;

  return (
    <Container component="main" sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom>
        Actualizar Producto
      </Typography>

      <Box component="form" sx={{ mb: 3 }}>
        <TextField
          fullWidth
          label="Nombre del Producto"
          value={producto.Nombre || ''}
          onChange={(e) => setProducto({ ...producto, Nombre: e.target.value })}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Precio de Venta"
          type="number"
          value={producto.PrecioVenta || ''}
          onChange={(e) => setProducto({ ...producto, PrecioVenta: e.target.value })}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Imagen (URL)"
          value={producto.Imagen || ''}
          onChange={(e) => setProducto({ ...producto, Imagen: e.target.value })}
          margin="normal"
        />
      </Box>

      <Typography variant="h6" gutterBottom>
        Ingredientes
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <TextField
          fullWidth
          label="Agregar Ingrediente"
          value={nuevoIngrediente}
          onChange={(e) => setNuevoIngrediente(e.target.value)}
          margin="normal"
        />
        <Button
          color="primary"
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAgregarIngrediente}
          sx={{ ml: 2 }}
        >
          Añadir
        </Button>
      </Box>

      <List>
        {ingredientes.map((ingrediente, index) => (
          <ListItem
            key={index}
            secondaryAction={
              <IconButton edge="end" color="secondary" onClick={() => handleEliminarIngrediente(index)}>
                <DeleteIcon />
              </IconButton>
            }
          >
            {ingrediente.Nombre}
          </ListItem>
        ))}
      </List>

      <Button variant="contained" color="primary" onClick={handleGuardar} fullWidth>
        Guardar Cambios
      </Button>

      <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleSnackbarClose}>
        <MuiAlert onClose={handleSnackbarClose} severity={alertSeverity}>
          {alertMessage}
        </MuiAlert>
      </Snackbar>
    </Container>
  );
}