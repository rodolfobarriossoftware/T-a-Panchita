//main.jsx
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
import TablaProcesoPreparacion from './components/ProcesoPreparacion/TablaProcesoPreparacion';
import CrearProcesoPreparacion from './components/ProcesoPreparacion/CrearProcesoPreparacion';
import CrearMenu from './components/Menu/CrearMenu';
import TablaMenu from './components/Menu/TablaMenu';
//import ActualizarCombo from './components/Combo/ActualizarCombo';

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
      /*{
        path: '/combo/actualizarCombo/:id',
        element: <ActualizarCombo />,
      },*/

      //Mantenimiento Producto
      {
        path: '/producto-table', //Lista de combos en mantenimientos
        element: <TablaProducto />,
      },
      {
        path: '/producto/crearProducto/',// Crear Nuevo Combo
        element: <CrearProducto />,
      },
      /*{
        path: '/producto/actualizarProducto/:id',
        element: <ActualizarProducto />,
      },*/

      //Mantenimiento Procesos Preparacion
      {
        path: '/proceso-table', //Lista de procesos en mantenimientos
        element: <TablaProcesoPreparacion />,
      },
      {
        path: '/procesoPreparacion/crearProceso/',// Crear Nuevo proceso
        element: <CrearProcesoPreparacion />,
      },
      /*{
        path: '/producto/actualizarProducto/:id',
        element: <ActualizarProducto />,
      },*/
      //Mantenimiento menu
      {
        path: '/menu-table/',
        element: <TablaMenu />,
      },
      {
        path: '/menu/crearMenu/',
        element: <CrearMenu />,
      },
      //{
        //path: '/menu/actualizarMenu/:id',
        //element: <ActualizarMenu />,
      //},

    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={rutas} />
  </StrictMode>
);
