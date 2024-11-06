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
import TablaMenu from './components/Menu/TablaMenu';
import CrearMenu from './components/Menu/CrearMenu';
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

      //Mantenimiento Menu
      {
        path: '/menu-table', //Lista de menus en mantenimiento
        element: <TablaMenu />,
      },
      {
        path: '/menu/crearMenu/', //Lista de menus en mantenimiento
        element: <CrearMenu />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={rutas} />
  </StrictMode>
);
