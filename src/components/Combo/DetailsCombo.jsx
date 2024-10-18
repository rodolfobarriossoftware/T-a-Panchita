//DetailsCombo
import React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Grid from '@mui/material/Grid2';
import ComboService from '../../services/ComboService';

export function DetailCombo() {
  const routeParams = useParams();
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    ComboService.getComboID(routeParams.id)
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

  
  const productos = data?.id_producto || [];

  return (
    <Container component="main" sx={{ mt: 8, mb: 2 }}>
      {data && (
        <Grid container spacing={2}>
          <Grid item xs={12} sm={5}>
            <Box
              component="img"
              sx={{
                borderRadius: '4%',
                maxWidth: '100%',
                height: 'auto',
              }}
              src={data.Imagen ? `${BASE_URL}/${data.Imagen}` : 'path/to/default-image.jpg'}
            />
          </Grid>
          <Grid item xs={12} sm={7}>
            <Typography variant="h4" component="h1" gutterBottom>
              {data.Nombre}
            </Typography>
            <Typography variant="h6" component="h2" gutterBottom>
              Categoría: {data.IdCategoriaPlatillo.Nombre}
            </Typography>
            <Typography component="span" variant="subtitle1" display="block">
              <Box fontWeight="bold" display="inline">Precio: </Box>
              {data.PrecioVenta} CRC
            </Typography>
            <Typography component="span" variant="subtitle1">
              <Box fontWeight="bold">Platillos:</Box>
              <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                {productos.length > 0 ? (
                  productos.map((producto) => (
                    <ListItem key={producto.IdPlatilloE}>
                      <ListItemText
                        primary={producto.Nombre}
                      />
                    </ListItem>
                  ))
                ) : (
                  <ListItemText primary="No disponibles" />
                )}
              </List>
            </Typography>
          </Grid>
        </Grid>
      )}
    </Container>
  );
}
