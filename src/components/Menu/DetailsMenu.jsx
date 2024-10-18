import React, { useEffect, useState } from 'react';
import MenuService from '../../services/MenuService';
import { Card, CardContent, Typography, Grid } from '@mui/material';

export function DetailsMenu() {
  const [menus, setMenus] = useState([]); // Cambiamos a un array para almacenar varios menús
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);

  // Llamada al servicio para obtener todos los menús inactivos
  useEffect(() => {
    MenuService.getMenuInactivo()
      .then((response) => {
        setMenus(response.data);
        setError('');
        setLoaded(true);
      })
      .catch((error) => {
        console.log(error);
        setError(error);
        setLoaded(true);
      });
  }, []);

  if (!loaded) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (menus.length === 0) return <p>No se encontraron menús inactivos.</p>;

  return (
    <Grid container justifyContent="center" sx={{ p: 2 }}>
      {menus.map((menu) => (
        <Grid item xs={12} md={6} key={menu.codigo} sx={{ mb: 3 }}>
          <Card sx={{ border: '1px solid #b48454', borderRadius: 6 }}>
            <CardContent>
              <Typography variant="h4" gutterBottom>
                Detalles del Menú: {menu.CategoriaMenu}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Código:</strong> {menu.codigo}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Categoría:</strong> {menu.CategoriaMenu}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Fecha Inicio:</strong> {menu.FechaInicio}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Fecha Final:</strong> {menu.FechaFinal}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Hora Inicio:</strong> {menu.HoraInicio}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Hora Final:</strong> {menu.HoraFinal}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
