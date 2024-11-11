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
import ProcesoService from '../../services/ProcesoPreparacionService';
import EstacionService from '../../services/EstacionService';
import { useNavigate } from 'react-router-dom';
import { FormControl } from '@mui/material';

// Definir esquema de validación
const procesoSchema = yup.object({
  IdProducto: yup.number().typeError('Seleccione un producto').required('El producto es requerido'),
  Estaciones: yup.array().of(
    yup.object().shape({
      IdEstacion: yup.number().typeError('Seleccione una estación').required('La estación es requerida'),
      Orden: yup.number().typeError('Ingrese un orden válido').required('El orden es requerido').positive('Debe ser un número positivo'),
    })
  ),
});

export function CrearProcesoPreparacion() {
  const navigate = useNavigate();
  const { control, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      IdProducto: '',
      Estaciones: [{ IdEstacion: '', Orden: '' }],
    },
    resolver: yupResolver(procesoSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'Estaciones',
  });

  const [estaciones, setEstaciones] = useState([]);
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    EstacionService.getEstaciones().then(response => setEstaciones(response.data));
    ProcesoService.getProductos().then(response => setProductos(response.data));
  }, []);

  const onSubmit = (data) => {
    ProcesoService.CrearProceso(data)
      .then(() => navigate('/proceso-table'))
      .catch((error) => console.error('Error al crear el proceso:', error));
  };

  const addNewEstacion = () => {
    append({ IdEstacion: '', Orden: '' });
  };

  const removeEstacion = (index) => {
    remove(index);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Box p={3}>
        <Typography variant="h5" gutterBottom>Crear Proceso de Preparación</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Controller
              name="IdProducto"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label="Producto"
                  SelectProps={{ native: true }}
                  error={Boolean(errors.IdProducto)}
                  helperText={errors.IdProducto?.message}
                >
                  <option value=""></option>
                  {productos.map(producto => (
                    <option key={producto.IdProducto} value={producto.IdProducto}>{producto.Nombre}</option>
                  ))}
                </TextField>
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>Estaciones</Typography>
            <Tooltip title="Agregar Estación">
              <IconButton color="primary" onClick={addNewEstacion}><AddIcon /></IconButton>
            </Tooltip>

            {fields.map((field, index) => (
              <Box key={field.id} display="flex" alignItems="center" mb={2}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <FormControl fullWidth>
                      <Controller
                        name={`Estaciones[${index}].IdEstacion`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            select
                            SelectProps={{ native: true }}
                            label={`Estación ${index + 1}`}
                            error={Boolean(errors.Estaciones?.[index]?.IdEstacion)}
                            helperText={errors.Estaciones?.[index]?.IdEstacion?.message}
                          >
                            <option value=""></option>
                            {estaciones.map(estacion => (
                              <option key={estacion.IdEstacion} value={estacion.IdEstacion}>{estacion.Nombre}</option>
                            ))}
                          </TextField>
                        )}
                      />
                    </FormControl>
                  </Grid>

                  <Grid item xs={4}>
                    <Controller
                      name={`Estaciones[${index}].Orden`}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          label="Orden"
                          fullWidth
                          error={Boolean(errors.Estaciones?.[index]?.Orden)}
                          helperText={errors.Estaciones?.[index]?.Orden?.message}
                        />
                      )}
                    />
                  </Grid>

                  {fields.length > 1 && (
                    <Grid item xs={2}>
                      <Button color="secondary" onClick={() => removeEstacion(index)}>Eliminar</Button>
                    </Grid>
                  )}
                </Grid>
              </Box>
            ))}
          </Grid>

          <Grid item xs={12}>
            <Button type="submit" variant="contained" color="primary" fullWidth>Guardar Proceso</Button>
          </Grid>
        </Grid>
      </Box>
    </form>
  );
}

export default CrearProcesoPreparacion;
