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

const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';

export function ActualizarCombo() {
  const routeParams = useParams();
  const [loaded, setLoaded] = useState(false);
  const [productosDisponibles, setProductosDisponibles] = useState([]);
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [imagenPreview, setImagenPreview] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('info');
  const navigate = useNavigate();

  const { control, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    ComboService.getComboID(routeParams.id)
      .then((response) => {
        const combo = response.data || {};
        setValue("IdCombo", combo.IdCombo);
        setValue("Nombre", combo.Nombre);
        setValue("IdCategoriaProducto", combo.IdCategoriaProducto?.IdCategoriaProducto);
        setValue("Precio", combo.Precio);
        setValue("Imagen", combo.Imagen);
        setImagenPreview(`${BASE_URL}/${combo.Imagen}`);
        setProductosSeleccionados(combo.Productos || []);
      })
      .finally(() => setLoaded(true));

    CategoriaService.getCategoria()
      .then((response) => setCategorias(response.data));

    ProductoService.getProductos()
      .then((response) => setProductosDisponibles(response.data));
  }, [routeParams.id, setValue]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImagenPreview(reader.result);
      reader.readAsDataURL(file);
      setValue("Imagen", file.name);
    }
  };

  const agregaProducto = () => {
    setProductosSeleccionados([...productosSeleccionados, { IdProducto: '', Nombre: '' }]);
  };

  const actualizaProducto = (index, value) => {
    const actualizadosProductos = [...productosSeleccionados];
    const producto = productosDisponibles.find((prod) => prod.IdProducto === value);

    // Validación para evitar duplicados
    if (actualizadosProductos.some((p) => p.IdProducto === value)) {
      setAlertMessage("El producto ya está en la lista.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }

    if (producto) {
      actualizadosProductos[index] = producto;
      setProductosSeleccionados(actualizadosProductos);
    }
  };

  const eliminaProducto = (index) => {
    setProductosSeleccionados(productosSeleccionados.filter((_, i) => i !== index));
  };

  const onSubmit = async (data) => {
    if (productosSeleccionados.length === 0) {
      setAlertMessage("Debe añadir al menos un producto.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }

    // Validación para el precio
    if (data.Precio < 500) {
      setAlertMessage("El precio no puede ser menor a 500.");
      setAlertSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    const formData = {
      IdCombo: data.IdCombo,
      Nombre: data.Nombre,
      Precio: data.Precio,
      IdCategoriaProducto: data.IdCategoriaProducto,
      Imagen: data.Imagen,
      Productos: productosSeleccionados.map((prod) => ({ IdProducto: prod.IdProducto })),
    };

    try {
      await ComboService.ActualizarCombo(formData);
      setAlertMessage("Combo actualizado exitosamente");
      setAlertSeverity("success");
      setSnackbarOpen(true);
      setTimeout(() => navigate('/combo-table'), 1000);
    } catch {
      setAlertMessage("Hubo un problema al intentar actualizar el combo.");
      setAlertSeverity("error");
      setSnackbarOpen(true);
    }
  };

  if (!loaded) return <p>Cargando...</p>;

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Actualizar Combo</Typography>
      <Box component="form" sx={{ mb: 3 }} onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="IdCombo"
          control={control}
          rules={{ required: "Dato requerido" }}
          render={({ field }) => (
            <TextField {...field} label="Identificador" fullWidth margin="normal" error={!!errors.IdCombo} helperText={errors.IdCombo?.message} disabled />
          )}
        />
        <Controller
          name="Nombre"
          control={control}
          rules={{ required: "El nombre es obligatorio" }}
          render={({ field }) => (
            <TextField {...field} label="Nombre del Combo" fullWidth margin="normal" error={!!errors.Nombre} helperText={errors.Nombre?.message} />
          )}
        />

        <Controller
          name="IdCategoriaProducto"
          control={control}
          rules={{ required: "La categoría es obligatoria" }}
          render={({ field }) => (
            <TextField {...field} select label="Categoría" fullWidth margin="normal" error={!!errors.IdCategoriaProducto} helperText={errors.IdCategoriaProducto?.message}>
              {categorias.map((categoria) => (
                <MenuItem key={categoria.IdCategoriaProducto} value={categoria.IdCategoriaProducto}>{categoria.Nombre}</MenuItem>
              ))}
            </TextField>
          )}
        />
        <Controller
          name="Precio"
          control={control}
          rules={{
            required: "El precio es obligatorio",
            validate: (value) => value >= 500 || "El precio no puede ser menor a 500.",
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Precio:"
              type="number"
              fullWidth
              margin="normal"
              error={!!errors.Precio}
              helperText={errors.Precio?.message}
            />
          )}
        />
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1">Imagen</Typography>
          {imagenPreview && <img src={imagenPreview} alt="Preview" style={{ maxWidth: '20%', marginBottom: '40px' }} />}
          <Button variant="contained" component="label">
            Cambiar Imagen
            <input type="file" hidden onChange={handleImageChange} />
          </Button>
        </Box>
        <Typography variant="h6">Productos</Typography>
        <Button onClick={agregaProducto} startIcon={<AddIcon />} color="primary">Añadir Producto</Button>
        {productosSeleccionados.map((prod, index) => (
          <Box key={index} display="flex" alignItems="center" mb={2}>
            <TextField
              select
              value={prod.IdProducto || ""}
              onChange={(e) => actualizaProducto(index, e.target.value)}
              fullWidth
              sx={{ mr: 2 }}
              SelectProps={{
                native: true,
              }}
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

        <Button type="submit" variant="contained" color="primary" fullWidth>Guardar</Button>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }} // Cambia la posición aquí
      >
        <MuiAlert onClose={() => setSnackbarOpen(false)} severity={alertSeverity}>
          {alertMessage}
        </MuiAlert>
      </Snackbar>
    </Container>
  );
}
