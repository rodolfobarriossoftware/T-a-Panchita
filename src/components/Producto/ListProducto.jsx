//ListProducto
import React from 'react';
import { useEffect, useState } from 'react';
import { ListCardProductos } from './ListCardProductos';
import ProductoService from '../../services/ProductoService';

export function ListProducto() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    ProductoService.getProductos()
      .then((response) => {
        setData(response.data);
        setError('');
        setLoaded(true);       
      })
      .catch((error) => {
        console.log(error);
        setError(error);
        setLoaded(true);
      });
  }, []);

  if (!loaded) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return <>{data && <ListCardProductos data={data} isShopping={true} />}</>;
}
