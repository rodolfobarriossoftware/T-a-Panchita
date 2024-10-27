//DetailsProducto
import React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Grid from '@mui/material/Grid2';
import ProductoService from '../../services/ProductoService';

export function DetailProducto() {
  const routeParams = useParams();
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    ProductoService.getProductoID(routeParams.id)
      .then((response) => {
        setData(response.data);
        setError('');
        setLoaded(true);
      })
      .catch((error) => {
        console.log(error);
        setError(error);
        setLoaded(true);
      });
  }, [routeParams.id]);

  if (!loaded) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  // Si los datos aún no están disponibles, se muestra un mensaje de carga o un valor vacío
  const ingredientes = data?.ListaIngredientes || [];
  const procesos = data?.ProcesosPreparacion || [];

  return (
    <Container component="main" sx={{ mt: 8, mb: 2 }}>
      {data && (
        <Grid container spacing={2}>
          <Grid item xs={2} sm={5} sx={{ display: 'flex', justifyContent: 'center' }} >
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
            <Grid container spacing={4}> {/* Opción 1: Espaciado general */}
              <Grid item xs={12} sm={6}>
                <Typography variant="h4" component="h1" gutterBottom>
                  {data.Nombre}
                </Typography>
                <Typography component="span" variant="subtitle1" display="block" sx={{ marginBottom: 2 }}> {/* Opción 2 */}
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
              </Grid>
                <Typography component="span" variant="subtitle1" sx={{ marginTop: 13 }}>
                  <Box fontWeight="bold">Procesos de Preparación:</Box>
                  <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                    {procesos.length > 0 ? (
                      procesos.map((proceso) => (
                        <ListItemText
                          key={proceso.IDEstacion}
                          primary={`Orden:${proceso.Orden} - ${proceso.NombreEstacion}`}
                        />
                      ))
                    ) : (
                      <ListItemText primary="No hay procesos de preparación disponibles" />
                    )}
                  </List>
                </Typography>
              
            </Grid>
          

        </Grid>
      )}
    </Container>
  );
}
