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
import ProductoService from '../../services/ProductoService';
import CategoriaService from '../../services/CategoriaService';
import { Controller, useForm } from "react-hook-form";
import { MenuItem } from '@mui/material';
import IngredienteService from '../../services/IngredienteService';

const BASE_URL = import.meta.env.VITE_BASE_URL + 'uploads';

export function ActualizarProducto() {
  const routeParams = useParams();
  const [loaded, setLoaded] = useState(false);
  const [ingredienteDisponibles, setIngredienteDisponibles] = useState([]);
  const [ingredienteSeleccionados, setIngredienteSeleccionados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [imagenPreview, setImagenPreview] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('info');
  const navigate = useNavigate();

  const { control, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    ProductoService.getProductoID(routeParams.id)
      .then((response) => {
        const producto = response.data || {};
        setValue("IdProducto", producto.IdProducto);
        setValue("Nombre", producto.Nombre);
        setValue("IdCategoriaProducto", producto.IdCategoriaProducto?.IdCategoriaProducto);
        setValue("Precio", producto.Precio);
        setValue("Imagen", producto.Imagen);
        setImagenPreview(`${BASE_URL}/${producto.Imagen}`);
        setIngredienteSeleccionados(producto.ListaIngredientes || []);
      })
      .finally(() => setLoaded(true));

    CategoriaService.getCategoria()
      .then((response) => setCategorias(response.data));

    IngredienteService.getIngredientes()
      .then((response) => setIngredienteDisponibles(response.data));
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

  const agregaIngrediente = () => {
    setIngredienteSeleccionados([...ingredienteSeleccionados, { IdIngrediente: '', Nombre: '' }]);
  };

  const actualizaIngrediente = (index, value) => {
    const actualizadosIngredientes = [...ingredienteSeleccionados];
    const ingrediente = ingredienteDisponibles.find((ing) => ing.IdIngrediente === value);

    // Validación para evitar duplicados
    if (actualizadosIngredientes.some((ing) => ing.IdIngrediente === value)) {
      setAlertMessage("El ingrediente ya está en la lista.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }

    if (ingrediente) {
      actualizadosIngredientes[index] = ingrediente;
      setIngredienteSeleccionados(actualizadosIngredientes);
    }
  };

  const eliminaIngrediente = (index) => {
    setIngredienteSeleccionados(ingredienteSeleccionados.filter((_, i) => i !== index));
  };

  const onSubmit = async (data) => {
    // Validación de precio
    if (data.Precio < 1000) {
      setAlertMessage("El precio no puede ser menor a 1000.");
      setAlertSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    if (ingredienteSeleccionados.length === 0) {
      setAlertMessage("Debe añadir al menos un ingrediente.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }

    const formData = {
      IdProducto: data.IdProducto,
      Nombre: data.Nombre,
      Precio: data.Precio,
      IdCategoriaProducto: data.IdCategoriaProducto,
      Imagen: data.Imagen,
      Ingredientes: ingredienteSeleccionados.map((ing) => ({ IdIngrediente: ing.IdIngrediente })),
    };

    try {
      await ProductoService.ActualizarProducto(formData);
      setAlertMessage("Producto actualizado exitosamente");
      setAlertSeverity("success");
      setSnackbarOpen(true);
      setTimeout(() => navigate('/producto-table'), 1000);
    } catch {
      setAlertMessage("Hubo un problema al intentar actualizar el producto.");
      setAlertSeverity("error");
      setSnackbarOpen(true);
    }
  };

  if (!loaded) return <p>Cargando...</p>;

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Actualizar Producto</Typography>
      <Box component="form" sx={{ mb: 3 }} onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="IdProducto"
          control={control}
          rules={{ required: "Dato requerido" }}
          render={({ field }) => (
            <TextField {...field} label="Identificador" fullWidth margin="normal" error={!!errors.IdProducto} helperText={errors.IdProducto?.message} disabled />
          )}
        />
        <Controller
          name="Nombre"
          control={control}
          rules={{ required: "El nombre es obligatorio" }}
          render={({ field }) => (
            <TextField {...field} label="Nombre del Platillo" fullWidth margin="normal" error={!!errors.Nombre} helperText={errors.Nombre?.message} />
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
            validate: (value) => value >= 1000 || "El precio no puede ser menor a 1000.",
          }}
          render={({ field }) => (
            <TextField {...field} label="Precio" type="number" fullWidth margin="normal" error={!!errors.Precio} helperText={errors.Precio?.message} />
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
        <Typography variant="h6">Ingredientes</Typography>
        <Button onClick={agregaIngrediente} startIcon={<AddIcon />} color="primary">Añadir Ingrediente</Button>
        {ingredienteSeleccionados.map((ing, index) => (
          <Box key={index} display="flex" alignItems="center" mb={2}>
            <TextField
              select
              value={ing.IdIngrediente || ""}
              onChange={(e) => actualizaIngrediente(index, e.target.value)}
              fullWidth
              sx={{ mr: 2 }}
              SelectProps={{
                native: true,
              }}
            >
              <option value="">Seleccione un ingrediente</option>
              {ingredienteDisponibles.map((ingrediente) => (
                <option key={ingrediente.IdIngrediente} value={ingrediente.IdIngrediente}>
                  {ingrediente.Nombre}
                </option>
              ))}
            </TextField>
            <IconButton onClick={() => eliminaIngrediente(index)} color="secondary">
              <DeleteIcon />
            </IconButton>
          </Box>
        ))}
        <Button type="submit" variant="contained" color="primary" fullWidth>Guardar</Button>
      </Box>
      <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={() => setSnackbarOpen(false)}>
        <MuiAlert onClose={() => setSnackbarOpen(false)} severity={alertSeverity}>{alertMessage}</MuiAlert>
      </Snackbar>
    </Container>
  );
}
