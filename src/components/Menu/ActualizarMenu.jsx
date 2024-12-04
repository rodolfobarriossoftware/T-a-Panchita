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
import ComboService from '../../services/ComboService';
import ProductoService from '../../services/ProductoService';
import { Controller, useForm } from "react-hook-form";
import { MenuItem } from '@mui/material';
import MenuService from '../../services/MenuService';
import CategoriaMenuService from '../../services/CategoriaMenuService';

export function ActualizarMenu() {
  const routeParams = useParams();
  const [loaded, setLoaded] = useState(false);

  const [productosDisponibles, setProductosDisponibles] = useState([]);
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);
  const [combosDisponibles, setcombosDisponibles] = useState([]);
  const [combosSeleccionados, setcombosSeleccionados] = useState([]);

  const [categorias, setCategorias] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('info');
  const navigate = useNavigate();

  const { control, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    MenuService.MenuSeleccionado(routeParams.id)
      .then((response) => {
        const menu = response.data || {};
        setValue("Codigo", menu.Codigo);
        setValue("FechaInicio", menu.FechaInicio);
        setValue("FechaFin", menu.FechaFinal);
        setValue("IdCategoria", menu.IdCategoria); 
        setValue("HoraInicio", menu.HoraInicio);
        setValue("HoraFinal", menu.HoraFinal);

        setProductosSeleccionados(menu.Productos || []);
        setcombosSeleccionados(menu.Combos || []);
      })
      .finally(() => setLoaded(true));

    CategoriaMenuService.getCategoriaMenu()
      .then((response) => setCategorias(response.data));

    ProductoService.getProductos()
      .then((response) => setProductosDisponibles(response.data));

    ComboService.getCombo()
      .then((response) => setcombosDisponibles(response.data));
}, [routeParams.id, setValue]);


  const agregaProducto = () => {
    setProductosSeleccionados([...productosSeleccionados, { IdProducto: '', Nombre: '' }]);
  };

  const agregaCombos = () => {
    setcombosSeleccionados([...combosSeleccionados, { IdCombo: '', Nombre: '' }]);
  };

  const actualizaProducto = (index, value) => {
    const actualizadosProductos = [...productosSeleccionados];
    const producto = productosDisponibles.find((prod) => prod.IdProducto === value);

    if (actualizadosProductos.some((p) => p.IdProducto === value)) {
      setAlertMessage("El producto ya está en la lista.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }

    if (producto) {
      actualizadosProductos[index] = producto;
      setProductosSeleccionados(actualizadosProductos);
    }
  };

  const actualizaCombo = (index, value) => {
    const actualizadosCombos = [...combosSeleccionados];
    const combo = combosDisponibles.find((comb) => comb.IdCombo === value);

    // Validación para evitar duplicados
    if (actualizadosCombos.some((c) => c.IdCombo === value)) {
      setAlertMessage("El combo ya está en la lista.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }

    if (combo) {
      actualizadosCombos[index] = combo;
      setcombosSeleccionados(actualizadosCombos);
    }
  };

  const eliminaProducto = (index) => {
    setProductosSeleccionados(productosSeleccionados.filter((_, i) => i !== index));
  };

  const eliminaCombos = (index) => {
    setcombosSeleccionados(combosSeleccionados.filter((_, i) => i !== index));
  };

  const onSubmit = (data) => {
    const currentDate = new Date().toISOString().split("T")[0]; // Fecha actual (YYYY-MM-DD)
    const currentTime = new Date().toISOString().split("T")[1].substring(0, 5); // Hora actual (HH:mm)
  
    const startDate = data.FechaInicio;
    const endDate = data.FechaFin;
    const startTime = data.HoraInicio;
    const endTime = data.HoraFinal;
  
    // Validación de fechas
    if (startDate < currentDate) {
      setAlertMessage("La fecha de inicio no puede ser un día anterior a la actual.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
    if (startDate > endDate) {
      setAlertMessage("La fecha de inicio no puede ser mayor que la fecha final.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
    if (endDate < currentDate) {
      setAlertMessage("La fecha final no puede ser menor que la fecha actual.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
  
    // Validación de horas
    if (startDate === currentDate && startTime < currentTime) {
      setAlertMessage("La hora de inicio no puede ser menor a la hora actual.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
    if (startTime === endTime) {
      setAlertMessage("La hora de inicio y la hora final no pueden ser la misma.");
      setAlertSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
  
    const formData = {
      Codigo: data.Codigo,
      FechaInicio: data.FechaInicio,
      FechaFin: data.FechaFin,
      HoraInicio: data.HoraInicio,
      HoraFinal: data.HoraFinal,
      IdCategoria: data.IdCategoria,
      Productos: productosSeleccionados.map((prod) => ({ IdProducto: prod.IdProducto })),
      Combos: combosSeleccionados.map((comb) => ({ IdCombo: comb.IdCombo })),
    };
  
    MenuService.ActualizarMenu(formData)
      .then(() => {
        setAlertMessage("Menu actualizado exitosamente");
        setAlertSeverity("success");
        setSnackbarOpen(true);
        setTimeout(() => navigate('/menu-table'), 1000);
      })
      .catch(() => {
        setAlertMessage("Hubo un problema al intentar actualizar el Menu.");
        setAlertSeverity("error");
        setSnackbarOpen(true);
      });
  };

  if (!loaded) return <p>Cargando...</p>;

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Actualizar Menu</Typography>
      <Box component="form"
    sx={{
      width: '100%',
      maxWidth: '1500px',
      p: 4,
      mt: 2,
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
      backgroundColor: '#ffffff',
    }}
    onSubmit={handleSubmit(onSubmit)}
  >
        <Controller
          name="Codigo"
          control={control}
          rules={{ required: "Dato requerido" }}
          render={({ field }) => (
            <TextField {...field} label="Identificador" fullWidth margin="normal" error={!!errors.IdCombo} helperText={errors.IdCombo?.message} disabled 
            sx={{ mt: 3 }}
            />
          
          )}
         
        />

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
              sx={{ mt: 3 }}
            />
          )}
          
        />

        <Controller
          name="FechaFin"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Fecha a finalizar"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              error={Boolean(errors.FechaFin)}
              helperText={errors.FechaFin?.message}
              sx={{ mt: 3 }}
            />
          )}
          
        />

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
              sx={{ mt: 3 }}
            />
          )}
          
        />

        <Controller
          name="HoraFinal"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Hora a finalizar"
              type="time"
              fullWidth
              InputLabelProps={{ shrink: true }}
              error={Boolean(errors.HoraFinal)}
              helperText={errors.HoraFinal?.message}
              sx={{ mt: 3 }}
            />
          )}
          
        />


        <Controller
          name="IdCategoria"
          control={control}
          rules={{ required: "La categoría es obligatoria" }}
          render={({ field }) => (
            <TextField {...field} select label="Categoría" fullWidth margin="normal" error={!!errors.IdCategoria} helperText={errors.IdCategoria?.message}>
              {categorias.map((categoria) => (
                <MenuItem key={categoria.IdCategoria} value={categoria.IdCategoria}>{categoria.Nombre}</MenuItem>
              ))}
            </TextField>
          )}
          sx={{ mt: 3 }}
        />

        <Typography variant="h6">Productos</Typography>
        <Button onClick={agregaProducto} startIcon={<AddIcon />} color="primary">Añadir Producto</Button>
        {productosSeleccionados.map((prod, index) => (
          <Box key={index} display="flex" alignItems="center" mb={2}>
            <TextField
              select
              value={prod.IdProducto || ""}
              onChange={(e) => actualizaProducto(index, e.target.value)}
              fullWidth
              sx={{ mr: 2 }}
              SelectProps={{
                native: true,
              }}
            >
              <option value="">Seleccione un producto</option>
              {productosDisponibles.map((producto) => (
                <option key={producto.IdProducto} value={producto.IdProducto}>
                  {producto.Nombre}
                </option>
              ))}
            </TextField>
            <IconButton onClick={() => eliminaProducto(index)} color="secondary">
              <DeleteIcon />
            </IconButton>
          </Box>
        ))}

        <Typography variant="h6">Combos</Typography>
        <Button onClick={agregaCombos} startIcon={<AddIcon />} color="primary">Añadir Combos</Button>
        {combosSeleccionados.map((comb, index) => (
          <Box key={index} display="flex" alignItems="center" mb={2}>
            <TextField
              select
              value={comb.IdCombo || ""}
              onChange={(e) => actualizaCombo(index, e.target.value)}
              fullWidth
              sx={{ mr: 2 }}
              SelectProps={{
                native: true,
              }}
            >
              <option value="">Seleccione un Combo</option>
              {combosDisponibles.map((combos) => (
                <option key={combos.IdCombo} value={combos.IdCombo}>
                  {combos.Nombre}
                </option>
              ))}
            </TextField>
            <IconButton onClick={() => eliminaCombos(index)} color="secondary">
              <DeleteIcon />
            </IconButton>
          </Box>
        ))}

        <Button type="submit" variant="contained" color="primary" fullWidth>Guardar</Button>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert onClose={() => setSnackbarOpen(false)} severity={alertSeverity}>
          {alertMessage}
        </MuiAlert>
      </Snackbar>
    </Container>
  );
}
