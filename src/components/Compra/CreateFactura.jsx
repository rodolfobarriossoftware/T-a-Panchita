import React, { useEffect, useState } from 'react';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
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

  const currentDate = format(new Date(), 'dd/MM/yyyy');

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
            toast.success(`Pedido creado #${response.data.id}`, {
              duration: 4000,
              position: 'top-center',
            });
            cleanCart();
            navigate('/rental');
          }
        })
        .catch((error) => {
          console.error(error);
          toast.error('Error al crear el pedido');
        });
    } catch (e) {
      console.error(e);
    }
  };

  const [dataUsers, setDataUsers] = useState([]);
  const [deliveryMode, setDeliveryMode] = useState('');
  const [address, setAddress] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);

  const handleCustomerChange = (customerId) => {
    setSelectedCustomerId(customerId);
    setAddress(''); // Limpia la dirección al cambiar de cliente
    setDeliveryMode(''); // Resetea el modo de entrega
  };
  
  const handleDeliveryChange = (mode) => {
    setDeliveryMode(mode);
  
    if (mode === 'domicilio') {
      if (!selectedCustomerId) {
        toast.error('Seleccione un cliente antes de elegir el modo de entrega.');
        return;
      }
  
      // Encuentra el cliente seleccionado para establecer su dirección
      const selectedCustomer = dataUsers.find(
        (customer) => customer.IdUsuario === selectedCustomerId
      );
  
      if (selectedCustomer && selectedCustomer.DireccionDomicilio) {
        setAddress(selectedCustomer.DireccionDomicilio);
      } else {
        setAddress('');
        toast.error('El cliente seleccionado no tiene dirección registrada.');
      }
    }
  };
  

  useEffect(() => {
    UsuarioService.getUsuarios()
      .then((response) => setDataUsers(response.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Grid container spacing={2} sx={{ p: 3 }}>
        <Grid item xs={12}>
          <Typography variant="h4" align="center" gutterBottom>
            Creación de Pedidos
          </Typography>
        </Grid>

        {/* Selección de cliente */}
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="customer">Cliente</InputLabel>
            <Controller
              name="customer_id"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  labelId="customer"
                  label="Cliente"
                  defaultValue=""
                  onChange={(e) => {
                    field.onChange(e);
                    handleCustomerChange(e.target.value);
                  }}
                >
                  {dataUsers.map((customer) => (
                    <MenuItem key={customer.IdUsuario} value={customer.IdUsuario}>
                      {customer.Nombre} {customer.PrimerApellido} {customer.SegundoApellido}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            <FormHelperText error>{errors.customer_id?.message || ' '}</FormHelperText>
          </FormControl>
        </Grid>

        {/* Modos de entrega */}
        <Grid item xs={12} sm={6}>
          <Typography variant="h6">Modo de Entrega</Typography>
          <FormControl fullWidth>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Button
                variant={deliveryMode === 'domicilio' ? 'contained' : 'outlined'}
                color="primary"
                onClick={() => handleDeliveryChange('domicilio')}
              >
                Envío a Domicilio
              </Button>
              <Button
                variant={deliveryMode === 'restaurante' ? 'contained' : 'outlined'}
                color="primary"
                onClick={() => handleDeliveryChange('restaurante')}
              >
                En Restaurante
              </Button>
            </div>
          </FormControl>
          {deliveryMode === 'domicilio' && (
            <TextField
              label="Dirección"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              fullWidth
              sx={{ mt: 2 }}
            />
          )}
        </Grid>

        {/* Carrito */}
        <Grid item xs={12}>
          <Cart />
        </Grid>

        {/* Botón de guardar */}
        <Grid item xs={12} align="center">
          <Button type="submit" variant="contained" color="secondary" sx={{ width: '50%' }}>
            Guardar
          </Button>
        </Grid>
      </Grid>
    </form>
  );
}
