import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './App';
import { Home } from './components/Home/Home';
import { PageNotFound } from './components/Home/PageNotFound';
import { ListProducto } from './components/Producto/ListProducto';
import { DetailProducto } from './components/Producto/DetailsProducto';
import { ListCombo } from './components/Combo/ListCombo';
import { DetailCombo } from './components/Combo/DetailsCombo';
import { ListMenu } from './components/Menu/ListMenu';
import { DetailsMenu } from './components/Menu/DetailsMenu';
import TablaCombo from './components/Combo/TablaCombo';
import CrearCombo from './components/Combo/CrearCombo';
import TablaProducto from './components/Producto/TablaProducto';
import CrearProducto from './components/Producto/CrearProducto';
import CrearMenu from './components/Menu/CrearMenu';
import TablaMenu from './components/Menu/TablaMenu';
import { ListProceso } from './components/ProcesoPreparacion/ListProcesos';
import { DetailProcesoPreparacion } from './components/ProcesoPreparacion/DetailsProcesoPreparacion';
import TablaProcesoPreparacion from './components/ProcesoPreparacion/TablaProcesoPreparacion';
import { ActualizarProcesoPreparacion } from './components/ProcesoPreparacion/ActualizarProcesoPreparacion';
import { Cart } from './components/Carrito/Cart';
import { CrearPedido } from './components/Carrito/CrearPedido';
import TablaPedido from './components/Çarrito/TablaPedido.jsx';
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
        element: <DetailProcesoPreparacion />,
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

      //Mantenimiento Producto
      {
        path: '/producto-table', //Lista de combos en mantenimientos
        element: <TablaProducto />,
      },
      {
        path: '/producto/crearProducto/',// Crear Nuevo Combo
        element: <CrearProducto />,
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
        path: '/carrito/cart/',
        element: <Cart />,
      },
      {
        path: '/carrito/crearPedido/',
        element: <CrearPedido />,
      },
      {
        path: '/facturaE/',
        element: <TablaPedido />,
      },

    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={rutas} />
  </StrictMode>
);
