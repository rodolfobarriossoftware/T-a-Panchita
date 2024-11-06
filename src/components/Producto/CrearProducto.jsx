import React, { useEffect, useState } from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import AddIcon from '@mui/icons-material/Add';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CategoriaService from '../../services/CategoriaService';
import ProductoService from '../../services/ProductoService';
import { useNavigate } from 'react-router-dom';
import IngredienteService from '../../services/IngredienteService';

const productoSchema = yup.object({
  Nombre: yup.string().required('El nombre del producto es requerido').min(2, 'Debe tener al menos 2 caracteres'),
  IdCategoriaProducto: yup.number().typeError('Seleccione una categoría').required('La categoría es requerida'),
  Imagen: yup.string().required('La imagen es requerida'),
  Precio: yup.number().typeError('Ingrese un precio válido').required('El precio es requerido').positive('Debe ser un número positivo'),

  Ingredientes: yup.array().of(
    yup.object().shape({
      IdIngrediente: yup.number().typeError('Seleccione un ingrediente').required('El ingrediente es requerido'),
    })
  ),
});

export function CrearProducto() {
  const navigate = useNavigate();
  const { control, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      Nombre: '',
      IdCategoriaProducto: '',
      Imagen: '',
      Precio: '',
      Productos: [{ IdProducto: '' }],
      Ingredientes: [{ IdIngrediente: '' }],
    },
    resolver: yupResolver(productoSchema),
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'Productos' });
  const [categorias, setCategorias] = useState([]);
  
  const [ingredientes, setIngredientes] = useState([]);

  useEffect(() => {
    CategoriaService.getCategoria().then(response => setCategorias(response.data));

    IngredienteService.getIngredientes().then(response => setIngredientes(response.data));
  }, []);

  const onFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setValue('Imagen', file.name); // Actualiza el campo Imagen con el nombre del archivo
    }
  };

  const onSubmit = (data) => {
    ProductoService.CrearProducto(data)
      .then(() => navigate('/producto-table'))
      .catch((error) => console.error('Error al crear el producto:', error));
  };

  const addNewIngrediente = () => {
    append({ IdIngrediente: '' });
  };

  const removeIngrediente = (index) => {
    remove(index);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Box p={3}>
        <Typography variant="h5" gutterBottom>Crear Producto</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Controller
              name="Nombre"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Nombre"
                  fullWidth
                  error={Boolean(errors.Nombre)}
                  helperText={errors.Nombre?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Controller
              name="IdCategoriaProducto"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  SelectProps={{ native: true }}
                  label="Categoría"
                  error={Boolean(errors.IdCategoriaProducto)}
                  helperText={errors.IdCategoriaProducto?.message}
                >
                  <option value=""></option>
                  {categorias.map(categoria => (
                    <option key={categoria.IdCategoriaProducto} value={categoria.IdCategoriaProducto}>{categoria.Nombre}</option>
                  ))}
                </TextField>
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              id="upload-button"
              onChange={onFileChange}
            />
            <label htmlFor="upload-button">
              <Button variant="contained" component="span">Seleccionar Imagen</Button>
            </label>
            <Controller
              name="Imagen"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Imagen" fullWidth error={Boolean(errors.Imagen)} helperText={errors.Imagen?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Controller
              name="Precio"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Precio"
                  fullWidth
                  error={Boolean(errors.Precio)}
                  helperText={errors.Precio?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>Ingredientes</Typography>
            <Tooltip title="Agregar Ingredientes">
              <IconButton color="primary" onClick={addNewIngrediente}><AddIcon /></IconButton>
            </Tooltip>
            {fields.map((field, index) => (
              <Box key={field.id} display="flex" alignItems="center" mb={2}>
                <FormControl fullWidth>
                  <Controller
                    name={`Ingredientes[${index}].IdIngrediente`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        select
                        SelectProps={{ native: true }}
                        label={`Ingrediente ${index + 1}`}
                        error={Boolean(errors.Ingredientes?.[index]?.IdIngrediente)}
                        helperText={errors.Ingredientes?.[index]?.IdIngrediente?.message}
                      >
                        <option value=""></option>
                        {ingredientes.map(ingrediente => (
                          <option key={ingrediente.IdIngrediente} value={ingrediente.IdProducto}>{ingrediente.Nombre}</option>
                        ))}
                      </TextField>
                    )}
                  />
                </FormControl>
                {fields.length > 1 && (
                  <Button color="secondary" onClick={() => removeIngrediente(index)} style={{ marginLeft: 8 }}>Eliminar</Button>
                )}
              </Box>
            ))}
          </Grid>
          <Grid item xs={12}>
            <Button type="submit" variant="contained" color="primary" fullWidth>Guardar Producto</Button>
          </Grid>
        </Grid>
      </Box>
    </form>
  );
}

export default CrearProducto;
