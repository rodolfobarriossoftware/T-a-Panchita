import React from 'react';
import { useEffect, useState } from 'react';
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
import {  useNavigate } from 'react-router-dom';
import UserService from '../../services/UserService';
import { toast } from 'react-hot-toast';
import ShopRentalService from '../../services/ShopRentalService';
import { Cart } from './Cart';
import RentalService from '../../services/RentalService';
import { format, parse } from 'date-fns';
import { useCart } from '../../hook/useCart';
import FacturaEService from '../../services/FacturaEService';
//https://www.npmjs.com/package/@hookform/resolvers

export function CrearPedido() {
  const navigate = useNavigate();
  //Identificador de la Tienda
  let idShopRental = 1;
  const {cart,cleanCart,getTotal}=useCart()
  

// Obtener fecha actual en formato dd/MM/yyyy
const currentDate = format(new Date(), 'dd/MM/yyyy');
  // Esquema de validación
  const movieRentalSchema = yup.object({
    customer_id: yup
      .number()
      .typeError('Seleccione un cliente')
      .required('El cliente es requerido'),
    rental_date: yup
      .string()
      .required('Especifique una fecha')
      .matches(/^([0-2][0-9]|3[0-1])(\/|-)(0[1-9]|1[0-2])\2(\d{4})$/,'Formato día/mes/año dd/mm/yyyy')
      .test('is-future-date', 'La fecha no puede ser menor a la actual', (value) => {
        const inputDate = parse(value, 'dd/MM/yyyy', new Date());
        const today = parse(currentDate, 'dd/MM/yyyy', new Date());
        return inputDate >= today;
      })
  });
  const {
    control, //register
    setValue,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      facturaEId: '',
      usuarioId: '',
      fecha: currentDate,
      //**Detalle de compra
      pedidos: cart,
      total: 0,
    },
    // Asignación de validaciones
    resolver: yupResolver(pedidosSchema),
  });
 
 
  const [error, setError] = useState('');
  // Si ocurre error al realizar el submit
  const onError = (errors, e) => console.log(errors, e);
  // Accion submit
  const onSubmit = (data) => {
    try {
      if (pedidosSchema.isValid()) {
       
        // Convertir fecha al formato de la BD (yyyy-mm-dd)

        const [day,month,year]=getValues("Fecha").split('/')
        const dateFormatDB=`${year}-${month}-${day}`
        //Asignar total
       const dataForm={
        ...data,
        fecha: dateFormatDB,
        total: getTotal(cart)
       }
         
        console.log('Formulario:',dataForm);
        //Crear alquiler
          FacturaEService.CrearFacturaE(dataForm)
          .then((response) => {
            setError(response.error)
            //Respuesta al usuario de creación
            if (response.data != null) {

              toast.success(`Pedido creado #${response.data.id}`, {
                duration: 4000,
                position: 'top-center',
              });
              cleanCart()
             // Redireccion a la tabla
             return navigate('/pedido');
            }
          })
          .catch((error) => {
            if (error instanceof SyntaxError) {
              console.log(error);
              setError(error);
              throw new Error('Respuesta no válida del servidor');
            }
          }) 
      }
    } catch (e) {
      //Error
      console.error(e);
    }
  };

  if (error) return <p>Error: {error.message}</p>;
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit, onError)} noValidate>
        <Grid container spacing={1}>
          <Grid size={12} sm={12}>
            <Typography variant="h5" gutterBottom>
              Crear Pedido
            </Typography>
          </Grid>
          <Grid size={12} sm={6}>
            <FormControl variant="standard" fullWidth sx={{ m: 1 }}>
              <Controller
                name="Fecha"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Fecha"
                    error={Boolean(errors.FacturaE)}
                    helperText={
                      errors.FacturaE ? errors.FacturaE.message : ' '
                    }
                  />
                )}
              />
            </FormControl>
          </Grid>
      
          <Grid size={12} sm={6}>
            <FormControl variant="standard" fullWidth sx={{ m: 1 }}>
              {/* Lista de clientes */}
              {loadedUsers && (
                <Controller
                  name="IdUsario"
                  control={control}
                  render={({ field }) => (
                    <>
                      <InputLabel id="usuario">Cliente</InputLabel>
                      <Select
                        {...field}
                        labelId="usuario"
                        label="Cliente"
                        defaultValue=""
                        value={field.value}
                      >
                        {dataUsers &&
                          dataUsers.map((usuario) => (
                            <MenuItem key={usuario.id} value={usuario.id}>
                              {usuario.Nombre}
                            </MenuItem>
                          ))}
                      </Select>
                    </>
                  )}
                />
              )}
              <FormHelperText sx={{ color: '#d32f2f' }}>
                {errors.IdUsario ? errors.IdUsario.message : ' '}
              </FormHelperText>
            </FormControl>
          </Grid>
          <Grid size={12} sm={8}>
            <Typography variant="h5" gutterBottom>
              Pedidos
            </Typography>
            {/* Detalle de Compra */}
            <Cart />
          </Grid>

          <Grid size={12} sm={12}>
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              sx={{ m: 1 }}
            >
              Guardar
            </Button>
          </Grid>
        </Grid>
      </form>
    </>
  );
}