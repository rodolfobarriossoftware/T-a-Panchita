//ListCombo
import React from 'react';
import { useEffect, useState } from 'react';
import ComboService from '../../services/ComboService';
import {ListCardCombo} from './ListCardCombo';


export function ListCombo() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    ComboService.getCombo()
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

  return <>{data && <ListCardCombo data={data} isShopping={true} />}</>;
}
