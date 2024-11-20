import React, { useState, useEffect } from 'react';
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
import IngredienteService from '../../services/IngredienteService';
import CategoriaService from '../../services/CategoriaService';
import { Controller, useForm } from "react-hook-form";
import { MenuItem } from '@mui/material';
import { useSearchParams } from 'react-router-dom';

export function ActualizarProducto() {
  const { id } = useSearchParams();
  const [ingredientesDisponibles, setIngredientesDisponibles] = useState([]);
  const [ingredientesSeleccionados, setIngredientesSeleccionados] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('info');
  const [categorias, setCategorias] = useState([]);

  const { control, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      Nombre: '',
      IdCategoriaProducto: '',
      Imagen: '',
      Precio: '',
      PrecioVenta: '',
      TotalIVA: '',
      Ingredientes: [{ IdIngrediente: '' }],
    },
  });

  useEffect(() => {
    ProductoService.getProductoID(id)
      .then((response) => {
        const producto = response.data.Producto || {};
        setValue("Nombre", producto.Nombre);
        setValue("IdCategoriaProducto", producto.IdCategoriaProducto);
        setValue("Imagen", producto.Imagen);
        setValue("Precio", producto.Precio);
        setValue("PrecioVenta", producto.PrecioVenta);
        setValue("TotalIVA", producto.TotalIVA);
        setIngredientesSeleccionados(response.data.Ingredientes || []);
      })
      .catch((error) => console.error("Error al cargar producto:", error));

    // Obtener categorías
    CategoriaService.getCategoria()
      .then((response) => {
        setCategorias(response.data);
      })
      .catch((error) => console.error("Error al cargar categorías:", error));

    // Obtener ingredientes
    IngredienteService.getIngredientes()
      .then((response) => {
        setIngredientesDisponibles(response.data);
      })
      .catch((error) => console.error("Error al cargar ingredientes:", error));
  }, [id, setValue]);



  const agregaIngrediente = () => {
    setIngredientesSeleccionados([...ingredientesSeleccionados, { IdIngrediente: '', Nombre: '' }]);
  };

  const actualizaIngrediente = (index, value) => {
    const actualizadosIngredientes = [...ingredientesSeleccionados];
    const ingrediente = ingredientesDisponibles.find((ing) => ing.IdIngrediente === value);
    if (ingrediente) {
      actualizadosIngredientes[index] = ingrediente;
      setIngredientesSeleccionados(actualizadosIngredientes);
    }
  };

  const eliminaIngrediente = (index) => {
    const actualizadosIngredientes = ingredientesSeleccionados.filter((_, i) => i !== index);
    setIngredientesSeleccionados(actualizadosIngredientes);
  };

  const onFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setValue("Imagen", file.name);
    }
  };
  
  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("Nombre", data.Nombre);
    formData.append("Precio", data.Precio);
    formData.append("PrecioVenta", data.PrecioVenta);
    formData.append("TotalIVA", data.TotalIVA);
    formData.append("IdCategoriaProducto", data.IdCategoriaProducto);
    formData.append("Imagen", document.getElementById("upload-button").files[0]); // Archivo seleccionado
    formData.append("Ingredientes", JSON.stringify(ingredientesSeleccionados.map((ing) => ({ IdIngrediente: ing.IdIngrediente }))));

    try {
      const response = await ProductoService.ActualizarProducto(formData, {
        headers: { "Content-Type": "multipart/form-data" },});

        setAlertMessage("Producto actualizado exitosamente");
        setAlertSeverity("success");
        setSnackbarOpen(true);
      } 
     catch (error) {
      console.error("Error al actualizar el producto:", error);
      setAlertMessage("Hubo un problema al intentar actualizar el producto.");
      setAlertSeverity("error");
      setSnackbarOpen(true);
    }
  };

  return (
    <Container>
          <Typography variant="h4" gutterBottom>
            Actualizar Producto: {control._defaultValues.Nombre || "Sin Nombre"}
          </Typography>
          <Box component="form" sx={{ mb: 3 }} onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="Nombre"
          control={control}
          rules={{ required: "El nombre es obligatorio" }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Nombre del Producto"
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
        <Controller
          name="PrecioVenta"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Precio de Venta"
              type="number"
              fullWidth
              margin="normal"
            />
          )}
        />
        <Controller
          name="TotalIVA"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Total IVA"
              type="number"
              fullWidth
              margin="normal"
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
          <Typography variant="h6">Ingredientes</Typography>
          <Button onClick={agregaIngrediente} startIcon={<AddIcon />} color="primary">
            Añadir Ingrediente
          </Button>
          {ingredientesSeleccionados.map((ing, index) => (
            <Box key={index} display="flex" alignItems="center" mb={2}>
              <TextField
                select
                value={ing.IdIngrediente}
                onChange={(e) => actualizaIngrediente(index, e.target.value)}
                SelectProps={{ native: true }}
                fullWidth
                sx={{ mr: 2 }}
              >
                <option value="">Seleccione un ingrediente</option>
                {ingredientesDisponibles.map((ingrediente) => (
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