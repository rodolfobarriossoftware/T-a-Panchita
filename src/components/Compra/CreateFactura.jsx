import React, { useEffect, useState } from 'react';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import { FormHelperText } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Cart } from './Cart';
import { format, parse } from 'date-fns';
import { useCart } from '../../hook/useCart';
import FacturaEService from '../../services/FacturaEService';
import UsuarioService from '../../services/UsuarioService';

export function CreateFactura() {
  const navigate = useNavigate();
  const { cart, cleanCart, getTotal } = useCart();

  // Obtener fecha actual en formato dd/MM/yyyy
  const currentDate = format(new Date(), 'dd/MM/yyyy');

  // Esquema de validación
  const PedidoSchema = yup.object({
    customer_id: yup
      .number()
      .typeError('Seleccione un cliente')
      .required('El cliente es requerido'),
    rental_date: yup
      .string()
      .required('Especifique una fecha')
      .matches(
        /^([0-2][0-9]|3[0-1])(\/|-)(0[1-9]|1[0-2])\2(\d{4})$/,
        'Formato día/mes/año dd/mm/yyyy'
      )
      .test('is-future-date', 'La fecha no puede ser menor a la actual', (value) => {
        const inputDate = parse(value, 'dd/MM/yyyy', new Date());
        const today = parse(currentDate, 'dd/MM/yyyy', new Date());
        return inputDate >= today;
      }),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      rental_date: currentDate,
      customer_id: '',
      shop_id: '',
      shop_name: '',
      producto: cart,
      PrecioVenta: 0,
    },
    resolver: yupResolver(PedidoSchema),
  });

  const onSubmit = (data) => {
    try {
      const [day, month, year] = data.rental_date.split('/');
      const dateFormatDB = `${year}-${month}-${day}`;
      const dataForm = {
        ...data,
        rental_date: dateFormatDB,
        PrecioVenta: getTotal(cart),
      };

      FacturaEService.CrearFactura(dataForm)
        .then((response) => {
          if (response.data) {
            toast.success(`Alquiler creado #${response.data.id}`, {
              duration: 4000,
              position: 'top-center',
            });
            cleanCart();
            navigate('/rental');
          }
        })
        .catch((error) => {
          console.error(error);
          toast.error('Error al crear el alquiler');
        });
    } catch (e) {
      console.error(e);
    }
  };

  // Manejo de listas de clientes y tiendas
  const [dataUsers, setDataUsers] = useState([]);
  useEffect(() => {
    UsuarioService.getUsuarios()
      .then((response) => setDataUsers(response.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Grid container spacing={1}>
          <Grid size={12}>
            <Typography variant="h5" gutterBottom>
              Creacion de Pedidos
            </Typography>
          </Grid>
          <Grid size={12} sm={6}>
            <FormControl variant="standard" fullWidth sx={{ m: 1 }}>
              <Controller
                name="rental_date"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Fecha"
                    type="text"
                    value={field.value || currentDate} // Usa field.value, pero con un valor por defecto
                    InputProps={{ readOnly: true }}
                    error={Boolean(errors.rental_date)}
                    helperText={errors.rental_date?.message || ' '}
                  />

                )}
              />
            </FormControl>
          </Grid>

          <Grid size={12} sm={6}>
            <FormControl variant="standard" fullWidth sx={{ m: 1 }}>
              <InputLabel id="customer">Cliente</InputLabel>
              <Controller
                name="customer_id"
                control={control}
                render={({ field }) => (
                  <Select {...field} labelId="customer" label="Cliente" defaultValue="">
                    {dataUsers.map((customer) => (
                      <MenuItem key={customer.IdUsuario} value={customer.IdUsuario}>
                        {customer.Nombre}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              <FormHelperText error>{errors.customer_id?.message || ' '}</FormHelperText>
            </FormControl>
          </Grid>
          <Grid size={12}>
            <Cart />
          </Grid>
          <Grid size={12}>
            <Button type="submit" variant="contained" color="secondary" sx={{ m: 1 }}>
              Guardar
            </Button>
          </Grid>
        </Grid>
      </form>
    </>
  );
}
