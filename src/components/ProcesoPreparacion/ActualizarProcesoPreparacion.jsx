import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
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
import EstacionService from '../../services/EstacionService';
import ProductoService from '../../services/ProductoService';
import ProcesoPreparacionService from '../../services/ProcesoPreparacionService';

export function ActualizarPorcesoPreparacion() {
  const routeParams = useParams();
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [estaciones, setEstaciones] = useState([]);
  const [procesos, setProcesos] = useState([]);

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
    const newProcesos = [...procesos];
    newProcesos[index][field] = value;
    setProcesos(newProcesos);
  };

  const removeProceso = (index) => {
    const newProcesos = procesos.filter((_, i) => i !== index);
    setProcesos(newProcesos);
  };

  // Nueva función para manejar la actualización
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
        alert('Proceso actualizado exitosamente');
      } else {
        alert('Error al actualizar el proceso');
      }
    } catch (error) {
      console.error('Error al actualizar el proceso:', error);
      alert('Hubo un problema al intentar actualizar el proceso.');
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
              sx={{
                borderRadius: '4%',
                height: 300,
              }}
              alt="Imagen del platillo"
              src={data.Imagen ? `${BASE_URL}/${data.Imagen}` : 'path/to/default-image.jpg'}
            />
          </Grid>
          <Grid item xs={12} sm={7}>
            <Typography variant="h4" component="h1" gutterBottom>
              {data.Nombre}
            </Typography>
            <Typography component="span" variant="subtitle1" display="block" sx={{ marginBottom: 2 }}>
              <Box fontWeight="bold" display="inline">Precio: </Box>
              ₡{data.PrecioVenta}
            </Typography>
            <Typography component="span" variant="subtitle1" sx={{ marginBottom: 2 }}>
              <Box fontWeight="bold">Ingredientes:</Box>
              <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                {ingredientes.length > 0 ? (
                  ingredientes.map((ingrediente) => (
                    <ListItemText
                      key={ingrediente.IdIngrediente}
                      primary={ingrediente.Nombre}
                    />
                  ))
                ) : (
                  <ListItemText primary="No hay ingredientes disponibles" />
                )}
              </List>
            </Typography>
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
                  {estaciones.map((Proceso) => (
                    <option key={Proceso.IdEstacion} value={Proceso.IdEstacion}>
                      {Proceso.Nombre}: {Proceso.Detalle}
                    </option>
                  ))}
                </TextField>
                <TextField
                  label="Orden"
                  type="number"
                  value={proceso.Orden}
                  onChange={(e) => updateProceso(index, 'Orden', e.target.value)}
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
    </Container>
  );
}
