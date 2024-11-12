import React from 'react';
import { useEffect, useState } from 'react';
import ProcesoPreparacionService from '../../services/ProcesoPreparacionService';
import { ListCardProcesoPreparacion } from './ListCardProcesos';

export function ListProceso() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    ProcesoPreparacionService.TodosProcesosPreparacionProducto()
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
  if (error) return <p>Error:{error.message}</p>;

  return <>{data && <ListCardProcesoPreparacion data={data} isShopping={true} />}</>;
}

