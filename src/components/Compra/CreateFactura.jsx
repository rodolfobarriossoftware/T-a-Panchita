import React, { useEffect, useState } from 'react';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { FormHelperText } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { format, parse } from 'date-fns';
import { useCart } from '../../hook/useCart';
import FacturaEService from '../../services/FacturaEService';
import ContadorService from '../../services/ContadorService';
import UsuarioService from '../../services/UsuarioService';
import TarjetasService from '../../services/TarjetasService';
import { Cart } from './Cart';
import CocinaService from '../../services/CocinaService';

// Validación con yup
const PedidoSchema = yup.object({
  customer_id: yup
    .number()
    .typeError('Seleccione un cliente')
    .required('El cliente es requerido'),
  rental_date: yup
    .string()
    .required('Especifique una fecha')
    .matches(/^([0-2][0-9]|3[0-1])(\/|-)(0[1-9]|1[0-2])\2(\d{4})$/, 'Formato día/mes/año dd/mm/yyyy')
    .test('is-future-date', 'La fecha no puede ser menor a la actual', (value) => {
      const inputDate = parse(value, 'dd/MM/yyyy', new Date());
      const today = parse(format(new Date(), 'dd/MM/yyyy'), 'dd/MM/yyyy', new Date());
      return inputDate >= today;
    }),
});

export function CreateFactura() {
  const navigate = useNavigate();
  const { cart, cleanCart, getTotal } = useCart();
  const [dataUsers, setDataUsers] = useState([]);
  const [dataTarjeta, setDataTarjeta] = useState([]);
  const [direccionCliente, setDireccionCliente] = useState('');
  const [mostrarDireccion, setMostrarDireccion] = useState(false);
  const [mostrarPagoTarjeta, setMostrarPagoTarjeta] = useState(false);

  const [NumeroTarjetaCliente, setNumeroTarjetaCliente] = useState(''); //Numero de tarjeta
  const [FechaTarjetaCliente, setFechaTarjetaCliente] = useState(''); //Fecha de Vencimiento
  const [CodigoTarjetaCliente, setCodigoTarjetaCliente] = useState(''); //Codigo

  // Formulario con react-hook-form
  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      rental_date: format(new Date(), 'dd/MM/yyyy'),
      customer_id: '',
      delivery_method: '1',  // Valor predeterminado
      payment_method: '1',   // Valor predeterminado
    },
    resolver: yupResolver(PedidoSchema),
  });

  // Obtener datos iniciales
  useEffect(() => {
    UsuarioService.getUsuarios()
      .then((response) => setDataUsers(response.data))
      .catch((error) => console.error(error));

    TarjetasService.All()
      .then((response) => setDataTarjeta(response.data))
      .catch((error) => console.error(error));
  }, []);

  // Manejar la selección de cliente
  const handleClienteChange = (idCliente) => {
    setValue('delivery_method', '');
    setValue('payment_method', '');
    setMostrarDireccion(false);
    setMostrarPagoTarjeta(false);

    const cliente = dataUsers.find((user) => user.IdUsuario === idCliente);
    setDireccionCliente(cliente?.DireccionDomicilio || 'Sin dirección registrada');

    const tarjeta = dataTarjeta.find((tarjeta) => tarjeta.IdUsuario === idCliente);
    setMostrarPagoTarjeta(tarjeta != null);
    setNumeroTarjetaCliente(tarjeta?.NumeroTarjeta || 'Sin numero de tarjeta registrada');
    setFechaTarjetaCliente(tarjeta?.FechaVencimiento || 'Sin fecha de tarjeta registrada');
    setCodigoTarjetaCliente(tarjeta?.IdTarjeta || 'Sin Codigo de tarjeta registrada');
  };

  // Manejar selección de método de entrega
  const handleEntregaChange = (idEntrega) => {
    setMostrarDireccion(idEntrega === '1');
    setValue('delivery_method', idEntrega);  // Actualiza el valor del formulario
  };

 // Manejar selección de método de pago
 const handlePagoChange = (idPago) => {
  setMostrarPagoTarjeta(idPago === '2');
  setValue('payment_method', idPago);  // Actualiza el valor del formulario
};

  // Crear la factura
const onSubmit = async (data) => {
  try {
      console.log("Datos del formulario:", data);
      
      // Validar que el carrito no esté vacío
      if (cart.length === 0) {
          toast.error('El carrito está vacío. No se puede crear la factura.');
          return;
      }

      // Obtener el ID de la factura desde el servicio de contador
      const response = await ContadorService.Conteo();
      const idFacturaE = response.data[0]?.id; // Acceder al primer elemento del array

      // Verificar si se obtuvo el ID
      if (!idFacturaE) {
          toast.error('No se pudo obtener el ID de la factura.');
          return;
      }

      console.log("ID de la factura:", idFacturaE);
      // Convertir la fecha al formato yyyy-mm-dd para la base de datos
      const [day, month, year] = data.rental_date.split('/'); // Divide la fecha por "/"
      const dateFormatDB = `${year}-${month}-${day}`; // Rearma la fecha como yyyy-mm-dd
      
      // Crear los detalles de la factura (productos o combos en el carrito)
      const facturaDetalle = cart.map((item) => ({
          IdProducto: item.IdProducto || null,
          IdCombo: item.IdCombo || null,
          Cantidad: item.Cantidad,
          Precio: item.Precio,
          TotalIVA: item.TotalIVA,
      }));
      
      // Crear el objeto de la factura
      const factura = {
          IdFacturaE: idFacturaE,
          Fecha: dateFormatDB, // Fecha en formato yyyy-mm-dd
          IdUsuario: data.customer_id,
          IdCategoriaEntrega: data.delivery_method,
          IdMetodoPago: data.payment_method,
          PrecioVenta: getTotal(cart), // Total del carrito
          IdEstado: "2", // Estado inicial de la factura
          FacturaDetalle: facturaDetalle, // Detalle de la factura
      };

     // Crear factura
     const facturaResponse = await FacturaEService.CrearFactura(factura);

     if (facturaResponse.data) {
         toast.success(`Factura creada con éxito. ID: ${facturaResponse.data.id}`);

         // Enviar detalles a Cocina
         const cocinaRequests = facturaDetalle.map((detalle) =>
             CocinaService.CrearCocina({
                 IdFacturaD: detalle.IdFacturaD || facturaResponse.data.id, // Usa ID generado o similar
                 IdProducto: detalle.IdProducto,
                 IdCombo: detalle.IdCombo,
                 Cantidad: detalle.Cantidad,
             })
         );

         // Esperar a que todos los detalles sean procesados
         await Promise.all(cocinaRequests);

         cleanCart(); // Limpiar el carrito
         navigate('/vistaCocina'); // Navegar a vista cocina

         // Lógica basada en la confirmación de cocina
         toast.success('Proceso de cocina completado.');
         navigate('/vistaFactura'); // Redirigir a la vista de factura después del proceso
     }
 } catch (error) {
     console.error(error);
     toast.error('Error al procesar los datos');
 }
};

  return (
  <form onSubmit={handleSubmit(onSubmit)} noValidate>
    <Grid container spacing={2} sx={{ p: 3 }}>
      {/* Título */}
      <Grid item xs={12}>
        <Typography variant="h4" align="center" gutterBottom>
          Creación de Pedidos
        </Typography>
      </Grid>

      {/* Selección de cliente */}
      <Grid item xs={12}>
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
                  handleClienteChange(e.target.value);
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

      {/* Método de entrega */}
      <Grid item xs={12}>
  <Typography variant="body1">Método de Entrega</Typography>
  <div>
    <label>
      <input
        type="radio"
        name="delivery_method"
        value="1"
        onChange={(e) => handleEntregaChange(e.target.value)}
        checked={watch('delivery_method') === '1'}
      />
      Entrega a Domicilio
    </label>
    <label>
      <input
        type="radio"
        name="delivery_method"
        value="2"
        onChange={(e) => handleEntregaChange(e.target.value)}
        checked={watch('delivery_method') === '2'}
      />
      Entrega en Tienda
    </label>
  </div>
</Grid>

      {/* Mostrar dirección si aplica */}
      {mostrarDireccion && (
        <Grid item xs={12}>
          <TextField
            label="Dirección"
            value={direccionCliente}
            fullWidth
            sx={{ mb: 2 }}
            disabled
          />
        </Grid>
      )}

      {/* Método de pago */}
      <Grid item xs={12}>
  <Typography variant="body1">Método de Pago</Typography>
  <div>
    <label>
      <input
        type="radio"
        name="payment_method"
        value="1"
        onChange={(e) => handlePagoChange(e.target.value)}
        checked={watch('payment_method') === '1'}
      />
      Pago en Efectivo
    </label>
    <label>
      <input
        type="radio"
        name="payment_method"
        value="2"
        onChange={(e) => handlePagoChange(e.target.value)}
        checked={watch('payment_method') === '2'}
      />
      Pago en Tarjeta
    </label>
    <label>
      <input
        type="radio"
        name="payment_method"
        value="3"
        onChange={(e) => handlePagoChange(e.target.value)}
        checked={watch('payment_method') === '3'}
      />
      Pago en Sinpe
    </label>
  </div>
</Grid>

      {/* Mostrar detalles de tarjeta si aplica */}
      {mostrarPagoTarjeta && (
        <>
          <Grid item xs={12}>
            <TextField
              label="Número de Tarjeta"
              placeholder="1234 5678 9012 3456"
              value={NumeroTarjetaCliente}
              fullWidth
              sx={{ mb: 2 }}
              disabled
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Fecha de Vencimiento"
              placeholder="MM/AA"
              value={FechaTarjetaCliente}
              fullWidth
              sx={{ mb: 2 }}
              disabled
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Código de Seguridad"
              placeholder="123"
              value={CodigoTarjetaCliente}
              fullWidth
              sx={{ mb: 2 }}
              disabled
            />
          </Grid>
        </>
      )}

      {/* Carrito */}
      <Grid item xs={12}>
        <Cart />
      </Grid>

      {/* Botón de guardar */}
      <Grid item xs={12} align="center">
      <Button
  type="submit"
  variant="contained"
  color="secondary"
  sx={{ width: '50%' }}
  disabled={Object.keys(errors).length > 0} // Desactiva el botón si hay errores
>
  Guardar
</Button>

      </Grid>
    </Grid>
  </form>
);

}
