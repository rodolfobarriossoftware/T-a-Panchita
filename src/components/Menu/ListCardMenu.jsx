import React from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton"; // Para el botón del ícono
import InfoIcon from "@mui/icons-material/Info"; // Ícono de información
import { Link } from 'react-router-dom'; // Enlace para redirigir
import PropTypes from "prop-types";

// Definición de las PropTypes
ListCardMenu.propTypes = {
  data: PropTypes.oneOfType([PropTypes.array, PropTypes.object]).isRequired, // Aceptar tanto array como objeto
};

export function ListCardMenu({ data }) {
  // Convertir el objeto en un array si no lo es
  const menuData = Array.isArray(data) ? data : [data];

  if (menuData.length === 0) {
    return (
      <Typography variant="h6" align="center">
        No hay menús registrados disponibles.
      </Typography>
    );
  }

  // Ordenar los menús por fecha de inicio de forma descendente
  const sortedData = [...menuData].sort((a, b) => new Date(b.FechaInicio) - new Date(a.FechaInicio));

  // Filtrar menús disponibles y no disponibles
  const availableMenus = sortedData.filter(item => {
    const fechaInicio = new Date(item.FechaInicio + 'T' + item.HoraInicio);
    const fechaFin = new Date(item.FechaFinal + 'T' + item.HoraFinal);
    const now = new Date();
    return now >= fechaInicio && now <= fechaFin; // Verificar si el menú está disponible
  });

  return (
    <Grid container sx={{ p: 2, minHeight: "100vh" }} spacing={3} justifyContent="center">
      {availableMenus.length > 0 && (
        <Grid item xs={12}>
          <Typography variant="h4" align="center" gutterBottom sx={{ mb: 3 }}>
            Menú Disponible
          </Typography>
          <Grid container spacing={3} direction="column" alignItems="center">
            {availableMenus.map((item) => (
              <Grid item xs={12} key={item.Codigo} sx={{ mb: 4 }}>
                <Card variant="outlined" sx={{
                  backgroundColor: "#b48454", // Color de fondo oscuro
                  border: "1px solid white",
                  width: "100%", 
                  maxWidth: "500px", 
                  borderRadius: 6, 
                  height: "auto", 
                  minHeight: "350px", 
                  padding: 2 
                }}>
                  <CardContent>
                    <Typography variant="h5" align="center" gutterBottom sx={{ color: "white" }}>
                      {item.Categoria}
                    </Typography>
                    <Typography variant="subtitle1" align="center" color="Black" gutterBottom>
                      Disponibilidad: {item.FechaInicio} {item.HoraInicio} - {item.FechaFinal} {item.HoraFinal}
                    </Typography>

                    {/* Mostrar productos */}
                    {Array.isArray(item.Productos) && item.Productos.length > 0 && (
                      <>
                        <Grid container alignItems="center" sx={{ mb: 2 }}>
                          <Grid item xs>
                            <hr style={{ border: "1px solid white", width: "100%" }} />
                          </Grid>
                          <Grid item>
                            <Typography variant="h6" gutterBottom sx={{ mx: 2, color: "white" }}>
                              Productos
                            </Typography>
                          </Grid>
                          <Grid item xs>
                            <hr style={{ border: "1px solid white", width: "100%" }} />
                          </Grid>
                        </Grid>

                        {item.Productos.map((producto) => (
                          <Grid container key={producto.IdPlatilloE} sx={{ mb: 2 }} alignItems="center">
                            <Grid item xs={12}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="body2" sx={{ color: "white", flex: "0 1 auto" }}>
                                  {producto.Nombre}
                                </Typography>
                                <span
                                  style={{
                                    flex: "1",
                                    borderBottom: "1px dotted white",
                                    margin: "0 8px",
                                    marginTop: "13px"
                                  }}
                                />
                                <Typography variant="body2" sx={{ color: "white", flex: "0 1 auto" }}>
                                  ₡{parseFloat(producto.Precio).toFixed(2)}
                                </Typography>
                              </div>
                            </Grid>
                          </Grid>
                        ))}
                      </>
                    )}

                    {/* Mostrar combos */}
                    {Array.isArray(item.Combos) && item.Combos.length > 0 && (
                      <>
                        <Grid container alignItems="center" sx={{ mb: 2 }}>
                          <Grid item xs>
                            <hr style={{ border: "1px solid white", width: "100%" }} />
                          </Grid>
                          <Grid item>
                            <Typography variant="h6" gutterBottom sx={{ mx: 2, color: "white" }}>
                              Combos
                            </Typography>
                          </Grid>
                          <Grid item xs>
                            <hr style={{ border: "1px solid white", width: "100%" }} />
                          </Grid>
                        </Grid>
                        {item.Combos.map((combo) => (
                          <Grid container key={combo.IdComboE} sx={{ mb: 3 }} alignItems="center">
                            <Grid item xs={12}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="body2" sx={{ color: "white", flex: "0 1 auto" }}>
                                  {combo.Nombre}
                                </Typography>
                                <span
                                  style={{
                                    flex: "1",
                                    borderBottom: "1px dotted white",
                                    margin: "0 8px",
                                    marginTop: "6px"
                                  }}
                                />
                                <Typography variant="body2" sx={{ color: "white", flex: "0 1 auto" }}>
                                  ₡{parseFloat(combo.Precio).toFixed(2)}
                                </Typography>
                              </div>
                            </Grid>
                          </Grid>
                        ))}
                      </>
                    )}

                    {/* Agregar ícono para ver más detalles */}
                    <Grid container justifyContent="center">
                      <IconButton 
                        component={Link} 
                        to={`/details-menu/${item.Codigo}`} // Cambia esta ruta si es necesario
                        color="primary"
                        aria-label="Ver detalles"
                        sx={{ color: 'white' }}
                      >
                        <InfoIcon />
                      </IconButton>
                    </Grid>

                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>
      )}
    </Grid>
  );
}
