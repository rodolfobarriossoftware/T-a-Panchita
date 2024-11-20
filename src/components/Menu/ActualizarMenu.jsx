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
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import MenuService from '../../services/MenuService';
import ProductoService from '../../services/ProductoService';
import ComboService from '../../services/ComboService';
import CategoriaMenuService from '../../services/CategoriaMenuService';
import { useNavigate, useParams } from 'react-router-dom';

const menuSchema = yup.object({
  FechaInicio: yup.date().required('La fecha de inicio es requerida'),
  FechaFinal: yup.date().required('La fecha final es requerida').min(yup.ref('FechaInicio'), 'La fecha final debe ser después de la fecha de inicio'),
  HoraInicio: yup.string().required('La hora de inicio es requerida'),
  HoraFinal: yup.string().required('La hora final es requerida'),
  IdCategoria: yup.number().required('La categoría es requerida'),
  Productos: yup.array().of(
    yup.object().shape({
      IdProducto: yup.number().required('Seleccione un producto')
    })
  ),
  Combos: yup.array().of(
    yup.object().shape({
      IdCombo: yup.number().required('Seleccione un combo')
    })
  )
});

export function ActualizarMenu() {
  const { codigo } = useParams(); // Obtener el código del menú desde los parámetros de la URL
  const navigate = useNavigate();
  
  const { control, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      Codigo: codigo,  // El código es fijo y no se puede modificar
      FechaInicio: '',
      FechaFinal: '',
      HoraInicio: '',
      HoraFinal: '',
      IdCategoria: '',
      Productos: [{ IdProducto: '' }],
      Combos: [{ IdCombo: '' }]
    },
    resolver: yupResolver(menuSchema)
  });

  const { fields: productosFields, append: appendProducto, remove: removeProducto } = useFieldArray({ control, name: 'Productos' });
  const { fields: combosFields, append: appendCombo, remove: removeCombo } = useFieldArray({ control, name: 'Combos' });
  
  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [combos, setCombos] = useState([]);

  useEffect(() => {
    // Cargar categorías, productos y combos
    CategoriaMenuService.getCategoriaMenu().then(response => setCategorias(response.data));
    ProductoService.getProductos().then(response => setProductos(response.data));
    ComboService.getCombo().then(response => setCombos(response.data));

    // Cargar datos del menú a actualizar
    MenuService.getMenuCompleto().then(response => {
      const menu = response.data.find(m => m.Codigo === codigo);
      if (menu) {
        setValue('FechaInicio', menu.FechaInicio);
        setValue('FechaFinal', menu.FechaFinal);
        setValue('HoraInicio', menu.HoraInicio);
        setValue('HoraFinal', menu.HoraFinal);
        setValue('IdCategoria', menu.IdCategoria);
        setValue('Productos', menu.Productos);
        setValue('Combos', menu.Combos);
      }
    }).catch(error => console.error('Error al cargar el menú:', error));
  }, [codigo, setValue]);

  const onSubmit = (data) => {
    MenuService.ActualizarMenu({ ...data, Codigo: codigo })
      .then(() => navigate('/menu-table'))
      .catch(error => console.error('Error al actualizar el menú:', error));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Box p={3}>
        <Typography variant="h5" gutterBottom>Actualizar Menú</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Código"
              value={codigo}
              fullWidth
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Controller
              name="FechaInicio"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Fecha de Inicio"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={Boolean(errors.FechaInicio)}
                  helperText={errors.FechaInicio?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Controller
              name="FechaFinal"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Fecha Final"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={Boolean(errors.FechaFinal)}
                  helperText={errors.FechaFinal?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Controller
              name="HoraInicio"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Hora de Inicio"
                  type="time"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={Boolean(errors.HoraInicio)}
                  helperText={errors.HoraInicio?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Controller
              name="HoraFinal"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Hora Final"
                  type="time"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={Boolean(errors.HoraFinal)}
                  helperText={errors.HoraFinal?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Controller
              name="IdCategoria"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label="Categoría"
                  SelectProps={{ native: true }}
                  error={Boolean(errors.IdCategoria)}
                  helperText={errors.IdCategoria?.message}
                >
                  <option value="">Seleccione una categoría</option>
                  {categorias.map(categoria => (
                    <option key={categoria.IdCategoria} value={categoria.IdCategoria}>
                      {categoria.Nombre}
                    </option>
                  ))}
                </TextField>
              )}
            />
          </Grid>

          {/* Productos */}
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>Productos</Typography>
            <Tooltip title="Agregar Producto">
              <IconButton color="primary" onClick={() => appendProducto({ IdProducto: '' })}><AddIcon /></IconButton>
            </Tooltip>
            {productosFields.map((field, index) => (
              <Box key={field.id} display="flex" alignItems="center" mb={2}>
                <Controller
                  name={`Productos[${index}].IdProducto`}
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      fullWidth
                      label={`Producto ${index + 1}`}
                      SelectProps={{ native: true }}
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
                <Button color="secondary" onClick={() => removeProducto(index)}>Eliminar</Button>
              </Box>
            ))}
          </Grid>

          {/* Combos */}
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>Combos</Typography>
            <Tooltip title="Agregar Combo">
              <IconButton color="primary" onClick={() => appendCombo({ IdCombo: '' })}><AddIcon /></IconButton>
            </Tooltip>
            {combosFields.map((field, index) => (
              <Box key={field.id} display="flex" alignItems="center" mb={2}>
                <Controller
                  name={`Combos[${index}].IdCombo`}
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      fullWidth
                      label={`Combo ${index + 1}`}
                      SelectProps={{ native: true }}
                      error={Boolean(errors.Combos?.[index]?.IdCombo)}
                      helperText={errors.Combos?.[index]?.IdCombo?.message}
                    >
                      <option value=""></option>
                      {combos.map(combo => (
                        <option key={combo.IdCombo} value={combo.IdCombo}>{combo.Nombre}</option>
                      ))}
                    </TextField>
                  )}
                />
                <Button color="secondary" onClick={() => removeCombo(index)}>Eliminar</Button>
              </Box>
            ))}
          </Grid>

          <Grid item xs={12}>
            <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary" fullWidth>
              Actualizar Menú
            </Button>
          </Grid>
        </Grid>
      </Box>
    </form>
  );
}

export default ActualizarMenu;
