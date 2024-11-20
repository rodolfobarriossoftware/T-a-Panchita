import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ComboService from '../../services/ComboService';
import ProductoService from '../../services/ProductoService';
import CategoriaService from '../../services/CategoriaService';
import { Controller, useForm } from "react-hook-form";
import { MenuItem } from '@mui/material';

export function ActualizarCombo() {
  const routeParams = useParams();
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [productosDisponibles, setProductosDisponibles] = useState([]);
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('info');
  const navigate = useNavigate();

  const { control, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    ComboService.getComboID(routeParams.id)
      .then((response) => {
        const combo = response.data.Combo || {};
        setValue("Nombre", combo.Nombre);
        setValue("IdCategoriaProducto", combo.IdCategoriaProducto);
        setValue("Imagen", combo.Imagen);
        setValue("Precio", combo.Precio);
        setProductosSeleccionados(response.data.Productos || []);
      })
      .catch((error) => {
        console.error(error);
        setError(error);
      })
      .finally(() => setLoaded(true));

    // Obtener categorías
    CategoriaService.getCategoria()
      .then((response) => setCategorias(response.data))
      .catch((error) => console.error("Error al cargar categorías:", error));

    // Obtener productos
    ProductoService.getProductos()
      .then((response) => setProductosDisponibles(response.data))
      .catch((error) => console.error("Error al cargar productos:", error));
  }, [routeParams.id]);

  const agregaProducto = () => {
    setProductosSeleccionados([...productosSeleccionados, { IdProducto: '', Nombre: '' }]);
  };

  const actualizaProducto = (index, value) => {
    const actualizadosProductos = [...productosSeleccionados];
    const producto = productosDisponibles.find((prod) => prod.IdProducto === value);
    if (producto) {
      actualizadosProductos[index] = producto;
      setProductosSeleccionados(actualizadosProductos);
    }
  };

  const eliminaProducto = (index) => {
    const actualizadosProductos = productosSeleccionados.filter((_, i) => i !== index);
    setProductosSeleccionados(actualizadosProductos);
  };

  const onFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setValue("Imagen", file.name);
    }
  };

  const onSubmit = async (data) => {
    const formData = {
      IdCombo: routeParams.id,
      Nombre: data.Nombre,
      Precio: data.Precio,
      PrecioVenta: data.PrecioVenta,
      TotalIVA: data.TotalIVA,
      IdCategoriaProducto: data.IdCategoriaProducto,
      Imagen: data.Imagen,
      Productos: productosSeleccionados.map((prod) => ({ IdProducto: prod.IdProducto })),
    };

    try {
      const response = await ComboService.ActualizarCombo(formData);
      if (response.status === 200) {
        setAlertMessage("Combo actualizado exitosamente");
        setAlertSeverity("success");
        setSnackbarOpen(true);
        setTimeout(() => {
          navigate('/combo-table');
        }, 1000);
      } else {
        throw new Error('Error al actualizar el combo');
      }
    } catch (error) {
      console.error("Error al actualizar el combo:", error);
      setAlertMessage("Hubo un problema al intentar actualizar el combo.");
      setAlertSeverity("error");
      setSnackbarOpen(true);
    }
  };

  if (!loaded) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Actualizar Combo: {control._defaultValues.Nombre || "Sin Nombre"}
      </Typography>
      <Box component="form" sx={{ mb: 3 }} onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="Nombre"
          control={control}
          rules={{ required: "El nombre es obligatorio" }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Nombre del Combo"
              fullWidth
              margin="normal"
              error={Boolean(errors.Nombre)}
              helperText={errors.Nombre?.message}
            />
          )}
        />
        <Controller
          name="Precio"
          control={control}
          rules={{ required: "El precio es obligatorio" }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Precio"
              type="number"
              fullWidth
              margin="normal"
              error={Boolean(errors.Precio)}
              helperText={errors.Precio?.message}
            />
          )}
        />
        <input
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          id="upload-button"
          onChange={onFileChange}
        />
        <label htmlFor="upload-button">
          <Button variant="contained" component="span">
            Seleccionar Imagen
          </Button>
        </label>
        <Controller
          name="Imagen"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Imagen"
              fullWidth
              margin="normal"
            />
          )}
        />
        <Controller
          name="IdCategoriaProducto"
          control={control}
          rules={{ required: "La categoría es obligatoria" }}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Categoría"
              fullWidth
              margin="normal"
              error={Boolean(errors.IdCategoriaProducto)}
              helperText={errors.IdCategoriaProducto?.message}
            >
              {categorias.map((categoria) => (
                <MenuItem key={categoria.IdCategoriaProducto} value={categoria.IdCategoriaProducto}>
                  {categoria.Nombre}
                </MenuItem>
              ))}
            </TextField>
          )}
        />
      </Box>
      <Typography variant="h6">Productos</Typography>
      <Button onClick={agregaProducto} startIcon={<AddIcon />} color="primary">
        Añadir Producto
      </Button>
      {productosSeleccionados.map((prod, index) => (
        <Box key={index} display="flex" alignItems="center" mb={2}>
          <TextField
            select
            value={prod.IdProducto}
            onChange={(e) => actualizaProducto(index, e.target.value)}
            SelectProps={{ native: true }}
            fullWidth
            sx={{ mr: 2 }}
          >
            <option value="">Seleccione un producto</option>
            {productosDisponibles.map((producto) => (
              <option key={producto.IdProducto} value={producto.IdProducto}>
                {producto.Nombre}
              </option>
            ))}
          </TextField>
          <IconButton onClick={() => eliminaProducto(index)} color="secondary">
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}
      <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary" fullWidth>
        Guardar
      </Button>
      <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={() => setSnackbarOpen(false)}>
        <MuiAlert onClose={() => setSnackbarOpen(false)} severity={alertSeverity}>
          {alertMessage}
        </MuiAlert>
      </Snackbar>
    </Container>
  );
}
