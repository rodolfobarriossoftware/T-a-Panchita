import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './App';
import { Home } from './components/Home/Home';
import { PageNotFound } from './components/Home/PageNotFound';
import { ListProducto } from './components/Producto/ListProducto';
import { DetailProducto } from './components/Producto/DetailsProducto';
import TablaProducto from './components/Producto/TablaProducto';
import CrearProducto from './components/Producto/CrearProducto';
import { ActualizarProducto } from './components/Producto/ActualizarProducto';
import { ListCombo } from './components/Combo/ListCombo';
import { DetailCombo } from './components/Combo/DetailsCombo';
import { ListMenu } from './components/Menu/ListMenu';
import { DetailsMenu } from './components/Menu/DetailsMenu';
import TablaCombo from './components/Combo/TablaCombo';
import CrearCombo from './components/Combo/CrearCombo';
import CrearMenu from './components/Menu/CrearMenu';
import TablaMenu from './components/Menu/TablaMenu';
import { ListProceso } from './components/ProcesoPreparacion/ListProcesos';
import TablaProcesoPreparacion from './components/ProcesoPreparacion/TablaProcesoPreparacion';
import { ActualizarProcesoPreparacion } from './components/ProcesoPreparacion/ActualizarProcesoPreparacion';
import { DetailsProcesoPreparacion } from './components/ProcesoPreparacion/DetailsProcesoPreparacion';
import ClienteVista from './components/Investigacion/VistaCliente';
import RepartidorVista from './components/Investigacion/VistaRepartidor';
import FacturaDetalle from './components/Investigacion/TablaDetalleFactura';
import { CreateFactura } from './components/Compra/CreateFactura';
import GraficosMasComprados from './components/Reportes/ReportesMasComprados';
import { ActualizarMenu } from './components/Menu/ActualizarMenu';
import { ActualizarCombo } from './components/Combo/ActualizarCombo';
import VistaCocina from './components/Cocina/VistaClienteCocina';
import VistaAdmin from './components/Cocina/VistaAdminCocina';


const rutas = createBrowserRouter([
  {
    element: <App />, 
    children: [
      {
        path: '/', 
        element: <Home />,
      },
      {
        path: '*', // Página no encontrada, debe ir al final
        element: <PageNotFound />,
      },
      {
        path: '/producto', // Lista de productos
        element: <ListProducto />,
      },
      {
        path: '/producto/:id', // Detalles de un producto específico
        element: <DetailProducto />, 
      },
      {
        path: '/combo', // Lista de combos
        element: <ListCombo />,
      },
      {
        path: '/combo/:id', // Detalles de un combo específico
        element: <DetailCombo />,
      },
      {
        path: '/procesoPreparacion',// Lista de Procesos Preparacion
        element: <ListProceso />,
      },
      {
        path: '/procesoPreparacion/:id',// Detalle Procesos Preparacion
        element: <DetailsProcesoPreparacion />,
      },  
      {
        path: '/menu', // Lista de menús
        element: <ListMenu />,
      },
      {
        path: '/details-menu/:id', // Detalles de un menú específico
        element: <DetailsMenu />, 
      },

      //Mantenimiento Combo
      {
        path: '/combo-table', //Lista de combos en mantenimiento
        element: <TablaCombo />,
      },
      {
        path: '/combo/crearCombo/',// Crear Nuevo Combo
        element: <CrearCombo />,
      },
      {
        path: '/combo/ActualizarCombo/:id',// Actualizar Combo
        element: <ActualizarCombo />,
      },

      //Mantenimiento Producto
      {
        path: '/producto-table', //Lista de productos en mantenimientos
        element: <TablaProducto />,
      },
      {
        path: '/producto/crearProducto/',// Crear Nuevo Producto
        element: <CrearProducto />,
      }, 
      {
        path: '/producto/ActualizarProducto/:id', // Tabla de procesos de prepracion
        element: <ActualizarProducto />,
      },  
      //Mantenimiento Procesos Preparacion
      {
        path: '/proceso-table', // Tabla de procesos de prepracion
        element: <TablaProcesoPreparacion />,
      },
      {
        path: '/procesoPreparacion/Actualizar/:id', // Tabla de procesos de prepracion
        element: <ActualizarProcesoPreparacion />,
      }, 
      //Mantenimiento menu
      {
        path: '/menu-table/',
        element: <TablaMenu />,
      },
      {
        path: '/menu/crearMenu/',
        element: <CrearMenu />,
      },
      {
        path: '/menu/ActualizarMenu/:id', 
        element: <ActualizarMenu />,
      },
      //Investigacion
      {
        path: '/vistaFactura',
        element: <ClienteVista />,
      },
      {
        path: '/vistaRepartidor',
        element: <RepartidorVista />,
      },
      {
        path: '/rental/crear/',
        element: <CreateFactura />,
      },
      {
        path: '/factura/detalle/:id',
        element: <FacturaDetalle />,
      },
      {
        path: '/reporte/',
        element: <GraficosMasComprados />,
      },

      //Cocina
      {
        path: '/vistaCocina',
        element: <VistaCocina />,
      },
      {
        path: '/vistaAdmin',
        element: <VistaAdmin />,
      },

    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={rutas} />
  </StrictMode>
);
