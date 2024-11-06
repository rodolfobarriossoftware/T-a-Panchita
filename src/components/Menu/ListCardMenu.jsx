import React from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import InfoIcon from "@mui/icons-material/Info";
import { Link } from 'react-router-dom';
import PropTypes from "prop-types";

ListCardMenu.propTypes = {
  data: PropTypes.object.isRequired,
};

export function ListCardMenu({ data }) {
  const menuData = [data];

  if (!menuData.length || Object.keys(menuData[0].Categoria).length === 0) {
    return (
      <Typography variant="h6" align="center">
        No hay menús registrados disponibles.
      </Typography>
    );
  }

  return (
    <Grid container sx={{ p: 2, minHeight: "100vh" }} justifyContent="center">
      {menuData.length > 0 && (
        <Grid item xs={12} md={8}>
          <Card variant="outlined" sx={{
            backgroundColor: "#b48454",
            border: "1px solid white",
            borderRadius: 6,
            padding: 4,
            maxWidth: "600px",
            margin: "0 auto",
          }}>
            <CardContent>
              <Typography variant="h4" align="center" gutterBottom sx={{ color: "white" }}>
                {menuData[0].CategoriaMenu}
              </Typography>
              <Typography variant="subtitle1" align="center" color="white" gutterBottom>
                Disponibilidad: <br /> {menuData[0].FechaInicio} {menuData[0].HoraInicio} <br /> {menuData[0].FechaFin} {menuData[0].HoraFinal}
              </Typography>

              {/* Por Categorías */}
              {Object.entries(menuData[0].Categoria).map(([categoriaNombre, categoria]) => (
                <div key={categoriaNombre}>
                  <Typography variant="h5" align="center" gutterBottom sx={{ color: "white", mt: 3 }}>
                    {categoriaNombre}
                  </Typography>
                  
                  {/* Combina Productos y Combos si existen, o usa arreglos vacíos */}
                  {[...(categoria.Productos || []), ...(categoria.Combos || [])].map((item) => (
                    <Grid container key={item.IdProducto || item.IdCombo} sx={{ mb: 1 }} alignItems="center">
                      <Grid item xs={12}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: "white", flex: "0 1 auto" }}>
                            {item.Nombre}
                          </Typography>
                          <span
                            style={{
                              flex: "1",
                              borderBottom: "1px dotted white",
                              margin: "0 8px",
                              marginTop: "8px"
                            }}
                          />
                          <Typography variant="body2" sx={{ color: "white", flex: "0 1 auto" }}>
                            ₡{parseFloat(item.Precio).toFixed(2)}
                          </Typography>
                        </div>
                      </Grid>
                    </Grid>
                  ))}
                </div>
              ))}

              {/* Ícono de detalles */}
              <Grid container justifyContent="center" sx={{ mt: 3 }}>
                <IconButton 
                  component={Link} 
                  to={`/details-menu/${menuData[0].Codigo}`} 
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
      )}
    </Grid>
  );
}
