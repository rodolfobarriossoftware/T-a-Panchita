import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import EstacionService from '../../services/EstacionService';
import ProductoService from '../../services/ProductoService';
import ProcesoPreparacionService from '../../services/ProcesoPreparacionService';

export function ActualizarProcesoPreparacion() {
  const routeParams = useParams();
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [estaciones, setEstaciones] = useState([]);
  const [procesos, setProcesos] = useState([]);
  const navigate = useNavigate();

  // Estados para el Snackbar
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('info');

  useEffect(() => {
    ProductoService.getProductoID(routeParams.id)
      .then((response) => {
        setData(response.data);
        setProcesos(response.data.ProcesosPreparacion || []);
        setLoaded(true);
      })
      .catch((error) => {
        console.log(error);
        setError(error);
        setLoaded(true);
      });

    EstacionService.getEstaciones()
      .then((response) => {
        setEstaciones(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [routeParams.id]);

  const addNewProceso = () => {
    setProcesos([...procesos, { IDEstacion: '', NombreEstacion: '', Orden: procesos.length + 1 }]);
  };

  const updateProceso = (index, field, value) => {
    // Validación para evitar seleccionar la misma estación dos veces
    if (field === 'IDEstacion') {
      const isDuplicate = procesos.some(
        (proceso, i) => proceso.IDEstacion === value && i !== index
      );
      if (isDuplicate) {
        setAlertMessage('La estación ya ha sido seleccionada');
        setAlertSeverity('warning');
        setSnackbarOpen(true);
        return;
      }
    }

    const newProcesos = [...procesos];
    newProcesos[index][field] = value;
    setProcesos(newProcesos);
  };

  const removeProceso = (index) => {
    // Validación para permitir solo la eliminación descendente
    if (index !== procesos.length - 1) {
      setAlertMessage('Solo se puede eliminar el último proceso');
      setAlertSeverity('warning');
      setSnackbarOpen(true);
      return;
    }
    const newProcesos = procesos.filter((_, i) => i !== index);
    setProcesos(newProcesos);
  };
  
  // Función para manejar la actualización
  const handleGuardar = async () => {
    const procesoData = {
      IdProducto: routeParams.id,
      Estaciones: procesos.map((proceso) => ({
        IdEstacion: proceso.IDEstacion,
        Orden: proceso.Orden,
      })),
    };

    try {
      const response = await ProcesoPreparacionService.ActualizarProceso(procesoData);
      if (response.status === 200) {
        setAlertMessage('Proceso actualizado exitosamente');
        setAlertSeverity('success');
        setSnackbarOpen(true);

        // Redirigir a '/proceso-table' después de un breve retraso para mostrar el Snackbar
        setTimeout(() => {
          navigate('/proceso-table');
        }, 1000);
      } else {
        setAlertMessage('Error al actualizar el proceso');
        setAlertSeverity('error');
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.error('Error al actualizar el proceso:', error);
      setAlertMessage('Hubo un problema al intentar actualizar el proceso.');
      setAlertSeverity('error');
      setSnackbarOpen(true);
    }
  };

  if (!loaded) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const ingredientes = data?.ListaIngredientes || [];

  return (
    <Container component="main" sx={{ mt: 8, mb: 2 }}>
      {data && (
        <Grid container spacing={2}>
          <Grid item xs={12} sm={5} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box
              component="img"
              sx={{ borderRadius: '4%', height: 300 }}
              alt="Imagen del platillo"
              src={data.Imagen ? `${BASE_URL}/${data.Imagen}` : 'path/to/default-image.jpg'}
            />
          </Grid>
          <Grid item xs={12} sm={7}>
            <Typography variant="h4" component="h1" gutterBottom>
              {data.Nombre}
            </Typography>
            <Typography variant="subtitle1">Precio: ₡{data.PrecioVenta}</Typography>
            <Typography variant="h6" gutterBottom>Ingredientes</Typography>
            <List>
              {ingredientes.map((ingrediente) => (
                <ListItemText key={ingrediente.IdIngrediente} primary={ingrediente.Nombre} />
              ))}
            </List>
            <Typography variant="h6" gutterBottom>Procesos de Preparación</Typography>
            <Button color="primary" onClick={addNewProceso} startIcon={<AddIcon />}>
              Añadir Proceso
            </Button>
            {procesos.map((proceso, index) => (
              <Box key={index} display="flex" alignItems="center" mb={2}>
                <TextField
                  select
                  SelectProps={{ native: true }}
                  value={proceso.IDEstacion}
                  onChange={(e) => updateProceso(index, 'IDEstacion', e.target.value)}
                  fullWidth
                  sx={{ mr: 2 }}
                >
                  <option value="">Seleccione una estación</option>
                  {estaciones.map((estacion) => (
                    <option key={estacion.IdEstacion} value={estacion.IdEstacion}>
                      {estacion.Nombre}: {estacion.Detalle}
                    </option>
                  ))}
                </TextField>
                <TextField
                  label="Orden"
                  type="number"
                  value={proceso.Orden}
                  onChange={(e) => updateProceso(index, 'Orden', e.target.value)}
                  disabled
                />
                <IconButton color="secondary" onClick={() => removeProceso(index)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}
          </Grid>
          <Grid item xs={12}>
            <Button onClick={handleGuardar} variant="contained" color="primary" fullWidth>
              Guardar
            </Button>
          </Grid>
        </Grid>
      )}

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }} // Cambia la posición aquí
      >
        <MuiAlert onClose={() => setSnackbarOpen(false)} severity={alertSeverity}>
          {alertMessage}
        </MuiAlert>
      </Snackbar>
    </Container>
  );
}
