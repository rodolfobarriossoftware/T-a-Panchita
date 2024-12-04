import React, { useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import Grid from '@mui/material/Grid';
import { useParams } from 'react-router-dom';
import ProcesoPreparacionService from '../../services/ProcesoPreparacionService';

export function DetailsProcesoPreparacion() {
  const routeParams = useParams();
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    ProcesoPreparacionService.getProcesoID(routeParams.id)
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

  const producto = data[0][0];
  const procesos = data[1];
  console.log(data);

  return (
    <Container component="main" sx={{ mt: 8, mb: 2 }}>
      {producto && (
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{
              position: 'relative',
              display: 'inline-block', 
              textAlign: 'center', 
            }}
            >
              <Typography
                variant="h6"
                sx={{
                  position: 'absolute',
                  top: '-10%', 
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: '#fff',
                  backgroundColor: 'rgba(0, 0, 0, 0.5)', 
                  padding: '4px 8px',
                  borderRadius: '4px',
                }}
              >
                {producto.Producto}
              </Typography>
              <Box
                component="img"
                sx={{
                  borderRadius: '4%',
                  height: 300,
                }}
                alt={`Imagen de ${producto.Producto}`}
                src={producto.Foto ? `${BASE_URL}/${producto.Foto}` : 'path/to/default-image.jpg'}
              />
            </Box>


          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography component="span" variant="h5" fontWeight="bold">
              Procesos de Preparación:
            </Typography>
            <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper', mt: 2 }}>
              {procesos.length > 0 ? (
                procesos.map((proceso, index) => (
                  <ListItemText
                    key={index}
                    primary={`Orden ${proceso.OrdenProceso} - ${proceso.NombreEstacion}`}
                    secondary={proceso.DetalleEstacion}
                  />
                ))
              ) : (
                <ListItemText primary="No hay procesos de preparación disponibles" />
              )}
            </List>
          </Grid>
        </Grid>
      )}
    </Container>
  );
}
