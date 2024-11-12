import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import { Link } from 'react-router-dom';
import { Info } from '@mui/icons-material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import PropTypes from 'prop-types';

ListCardProcesoPreparacion.propTypes = {
  data: PropTypes.array,
  isShopping: PropTypes.bool.isRequired,
};

export function ListCardProcesoPreparacion({ data, isShopping }) {
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const defaultImage = 'path/to/default-image.jpg'; 

  // Estados para controlar la visibilidad del Snackbar y el mensaje
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  // Función para manejar el clic en el icono de información
  const handleInfoClick = (item) => {
    if (item.CantidadEstaciones > 0) {
      // Acceso permitido, no mostrar alerta
      setSnackbarOpen(false);
    } else {
      // Mostrar alerta si CantidadEstaciones es 0
      setAlertMessage("No hay proceso de preparación para este producto. Agregelos en Mantenimientos -> Procesos de preparacion");
      setSnackbarOpen(true);
    }
  };

  // Cerrar el Snackbar
  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbarOpen(false);  // Ocultar el Snackbar
  };

  <Snackbar
  open={snackbarOpen}
  autoHideDuration={6000}
  onClose={handleSnackbarClose}
  anchorOrigin={{ vertical: 'top', horizontal: 'center' }}  // Posición en la parte superior y centrado
>
  <MuiAlert
    onClose={handleSnackbarClose}
    severity="info"
    sx={{ width: '100%', maxWidth: '500px' }}  // Tamaño personalizado
  >
    {alertMessage}
  </MuiAlert>
</Snackbar>


  return (
    <Grid container sx={{ p: 2 }} spacing={3}>
      {data &&
        data.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.IdProducto}>
            <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
              <CardHeader
                sx={{
                  p: 1,
                  backgroundColor: (theme) => theme.palette.secondary.main,
                  color: (theme) => theme.palette.common.white,
                  textAlign: 'center',
                }}
                title={item.Producto}
              />
              <CardMedia
                component="img"
                image={item.Foto ? `${BASE_URL}/${item.Foto}` : defaultImage}
                alt={item.Nombre}
                sx={{
                  height: 300,
                  objectFit: 'cover', 
                }}
              />
              <CardContent>
                {isShopping && (
                  <Typography variant="h6" align="left" sx={{ mt: 1 }}>
                    Total de Estaciones {item.CantidadEstaciones}
                  </Typography>
                )}
              </CardContent>
              <CardActions
                disableSpacing
                sx={{
                  backgroundColor: (theme) => theme.palette.action.focus,
                  color: (theme) => theme.palette.common.white,
                  justifyContent: 'space-between',
                  p: 1,
                }}
              >
                <IconButton
                  component={Link}
                  to={item.CantidadEstaciones > 0 ? `/procesoPreparacion/${item.IdProducto}` : "#"}
                  aria-label="Detalle"
                  onClick={() => handleInfoClick(item)}  // Pasar el item al hacer clic
                >
                  <Info />
                </IconButton>
                {isShopping && (
                  <IconButton aria-label="Comprar">
                    <AddShoppingCartIcon />
                  </IconButton>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      
      {/* Snackbar para mostrar el mensaje */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}  // Posición en la parte superior y centrado
      >
        <MuiAlert
          onClose={handleSnackbarClose}
          severity="info"
          sx={{ width: '100%', maxWidth: '700px' }}  // Tamaño personalizado
        >
          {alertMessage}
        </MuiAlert>
      </Snackbar>
    </Grid>
  );
}
