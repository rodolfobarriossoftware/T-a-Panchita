import React, { useEffect, useState } from "react";
import { Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer, BarChart } from "recharts";
import { Container, Typography, Box, CircularProgress, Divider } from "@mui/material";
import ReporteService from "../../services/ReporteService";

const GraficosMasComprados = () => {
  const [productosData, setProductosData] = useState([]);
  const [combosData, setCombosData] = useState([]);
  const [enviosData, setEnviosData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productosResponse, combosResponse, enviosResponse] = await Promise.all([
          ReporteService.VistaProductosMasComprados(),
          ReporteService.VistaCombosMasComprados(),
          ReporteService.VistaCantidadPedidosPorEstado(),
        ]);

        setProductosData(
          productosResponse.data.map((item) => ({
            nombreProducto: item.Nombre,
            cantidad: parseInt(item.TotalCantidadVendida, 10),
          }))
        );

        setCombosData(
          combosResponse.data.map((item) => ({
            nombreCombo: item.Nombre,
            cantidad: parseInt(item.TotalCantidadVendida, 10),
          }))
        );

        setEnviosData(
          enviosResponse.data.map((item) => ({
            nombreEnvio: item.EstadoFactura,
            cantidad: parseInt(item.CantidadPedidos, 10),
          }))
        );
      } catch (error) {
        console.error("Error obteniendo datos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Container sx={{ textAlign: "center", mt: 5 }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Cargando datos...
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Reportes de Ventas
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Visualiza los datos de productos, combos y pedidos más relevantes.
      </Typography>
      
      <Box sx={{ mb: 5 }}>
        <Typography variant="h5" gutterBottom>
          Productos Más Comprados
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={productosData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nombreProducto" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="cantidad" fill="#4285F4" name="Cantidad Vendida" />
          </BarChart>
        </ResponsiveContainer>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ mb: 5 }}>
        <Typography variant="h5" gutterBottom>
          Combos Más Comprados
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={combosData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nombreCombo" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="cantidad" fill="#34A853" name="Cantidad Vendida" />
          </BarChart>
        </ResponsiveContainer>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ mb: 5 }}>
        <Typography variant="h5" gutterBottom>
          Pedidos
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={enviosData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nombreEnvio" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="cantidad" fill="#FBBC05" name="Cantidad de Pedidos" />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Container>
  );
};

export default GraficosMasComprados;

