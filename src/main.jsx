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
      }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={rutas} />
  </StrictMode>
);
