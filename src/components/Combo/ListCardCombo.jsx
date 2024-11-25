import React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import { Info } from '@mui/icons-material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import PropTypes from 'prop-types';
import { useCart } from '../../hook/useCart';

ListCardCombo.propTypes = {
  data: PropTypes.array,
  isShopping: PropTypes.bool.isRequired,
};

export function ListCardCombo({ data, isShopping }) {
  const { addItem } = useCart()
  const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';
  const defaultImage = 'path/to/default-image.jpg'; // Ruta de imagen por defecto

  return (
    <Grid container sx={{ p: 2 }} spacing={3}>
      {data &&
        data.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.IdCombo}>
            <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
              <CardHeader
                sx={{
                  p: 1,
                  backgroundColor: (theme) => theme.palette.secondary.main,
                  color: (theme) => theme.palette.common.white,
                  textAlign: 'center',
                }}
                title={item.Nombre}
              />
              <CardMedia
                component="img"
                image={item.Imagen ? `${BASE_URL}/${item.Imagen}` : defaultImage}
                alt={item.Nombre}
                sx={{
                  height: 300,
                  objectFit: 'cover',
                }}
              />
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {item.Categoria}
                </Typography>
                {isShopping && (
                  <Typography variant="h6" align="right" sx={{ mt: 1 }}>
                    ₡{item.PrecioVenta}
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
                  to={`/combo/${item.IdCombo}`}
                  aria-label="Detalle"
                >
                  <Info />
                </IconButton>
                {isShopping && (
                  <IconButton
                    aria-label="Comprar"
                    sx={{ ml: 'auto' }}
                    onClick={() => addItem({ ...item, type: 'combo' })}
                  >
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
