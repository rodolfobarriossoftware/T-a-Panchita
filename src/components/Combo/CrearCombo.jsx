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
import ComboService from '../../services/ComboService';
import CategoriaService from '../../services/CategoriaService';
import ProductoService from '../../services/ProductoService';
import { useNavigate } from 'react-router-dom';

const comboSchema = yup.object({
  Nombre: yup.string().required('El nombre del combo es requerido').min(2, 'Debe tener al menos 2 caracteres'),
  IdCategoriaProducto: yup.number().typeError('Seleccione una categoría').required('La categoría es requerida'),
  Imagen: yup.string().required('La imagen es requerida'),
  Precio: yup.number().typeError('Ingrese un precio válido').required('El precio es requerido').positive('Debe ser un número positivo'),
  Productos: yup.array().of(
    yup.object().shape({
      IdProducto: yup.number().typeError('Seleccione un producto').required('El producto es requerido'),
    })
  ),
});

export function CrearCombo() {
  const navigate = useNavigate();
  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      Nombre: '',
      IdCategoriaProducto: '',
      Imagen: '',
      Precio: '',
      Productos: [{ IdProducto: '' }],
    },
    resolver: yupResolver(comboSchema),
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'Productos' });

  const addNewProducto = () => append({ IdProducto: '' });
  const removeProducto = (index) => fields.length > 1 && remove(index);

  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    CategoriaService.getCategoria().then(response => setCategorias(response.data));
    ProductoService.getProductos().then(response => setProductos(response.data));
  }, []);

  const onSubmit = (data) => {
    ComboService.CrearCombo(data)  // Cambié GuardarCombo a CrearCombo
      .then(() => navigate('/combo-table'))
      .catch((error) => console.error('Error al crear el combo:', error));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h5">Crear Combo</Typography>
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name="Nombre"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Nombre" error={Boolean(errors.Nombre)} helperText={errors.Nombre?.message} />
              )}
            />
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name="IdCategoriaProducto"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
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
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name="Imagen"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Imagen" error={Boolean(errors.Imagen)} helperText={errors.Imagen?.message} />
              )}
            />
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <Controller
              name="Precio"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Precio" error={Boolean(errors.Precio)} helperText={errors.Precio?.message} />
              )}
            />
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h6">Productos</Typography>
          <Tooltip title="Agregar Producto">
            <IconButton color="primary" onClick={addNewProducto}><AddIcon /></IconButton>
          </Tooltip>
          {fields.map((field, index) => (
            <div key={field.id}>
              <FormControl fullWidth>
                <Controller
                  name={`Productos[${index}].IdProducto`}
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      SelectProps={{ native: true }}
                      label={`Producto ${index + 1}`}
                      error={Boolean(errors.Productos?.[index]?.IdProducto)}
                      helperText={errors.Productos?.[index]?.IdProducto?.message}
                    >
                      <option value=""></option>
                      {productos.map(producto => (
                        <option key={producto.IdProducto} value={producto.IdProducto}>{producto.Nombre}</option>
                      ))}
                    </TextField>
                  )}
                />
              </FormControl>
              {fields.length > 1 && (
                <Button color="secondary" onClick={() => removeProducto(index)}>Eliminar</Button>
              )}
            </div>
          ))}
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" color="primary">Guardar Combo</Button>
        </Grid>
      </Grid>
    </form>
  );
}

export default CrearCombo;
