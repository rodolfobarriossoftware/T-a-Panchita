//ListProcesos
import React from 'react';
import { useEffect, useState } from 'react';
import ProcesoService from '../../services/ProcesoService';
import {ListCardProceso} from './ListCardProceso';


export function ListProcesos() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    ProcesoService.getProceso()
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

  return <>{data && <ListCardProceso data={data} isShopping={true} />}</>;
}
