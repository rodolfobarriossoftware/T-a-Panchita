import React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import { Info } from '@mui/icons-material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import PropTypes from 'prop-types';

ListCardProductos.propTypes = {
  data: PropTypes.array,
  isShopping: PropTypes.bool.isRequired,
};

export function ListCardProductos({ data, isShopping }) {
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const defaultImage = 'path/to/default-image.jpg'; // Ruta de imagen por defecto

  return (
    <Grid container sx={{ p: 2 }} spacing={3}>
      {data &&
        data.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.IdPlatilloE}>
            <Card>
              <CardHeader
                sx={{
                  p: 0,
                  backgroundColor: (theme) => theme.palette.secondary.main,
                  color: (theme) => theme.palette.common.white,
                }}
                style={{ textAlign: 'center' }}
                title={item.Nombre}
              />
              <CardMedia
                component="img"
                image={item.Imagen ? `${BASE_URL}/${item.Imagen}` : defaultImage}
                alt={item.Nombre}
              />
              <CardContent>
              <Typography variant="body2" color="text.secondary">
                  Categoria:{item.Categoria} 
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Precio: ₡{item.Precio}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  IVA: ₡{item.TotalIVA}
                </Typography>
                {isShopping && (
                  <Typography variant="h6" align="right" gutterBottom>
                    ₡{item.PrecioVenta}
                  </Typography>
                )}
              </CardContent>
              <CardActions
                disableSpacing
                sx={{
                  backgroundColor: (theme) => theme.palette.action.focus,
                  color: (theme) => theme.palette.common.white,
                }}
              >
                <IconButton
                  component={Link}
                  to={`/producto/${item.IdPlatilloE}`}
                  aria-label="Detalle"
                  sx={{ ml: 'auto' }}
                >
                  <Info />
                </IconButton>
                {isShopping && (
                  <IconButton aria-label="Comprar" sx={{ ml: 'auto' }}>
                    <AddShoppingCartIcon />
                  </IconButton>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
    </Grid>
  );
}
