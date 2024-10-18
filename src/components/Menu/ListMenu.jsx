//ListMenu
import React, { useEffect, useState } from 'react';
import MenuService from '../../services/MenuService'; 
import { ListCardMenu } from './ListCardMenu';

export function ListMenu() {
  const [data, setData] = useState([]); // Menús registrados
  const [error, setError] = useState(''); // Error del API
  const [loaded, setLoaded] = useState(false); // Estado de carga

  // Obtener menús registrados
  useEffect(() => {
    const fetchMenuList = async () => {
      try {
        const response = await MenuService.getMenuCompleto(); 
        setData(response.data || []); // Asigna los datos de menús registrados
        setError('');
      } catch (error) {
        console.error(error);
        setError('Error al obtener los menús registrados.');
      } finally {
        setLoaded(true); // Indica que los datos han sido cargados
      }
    };

    fetchMenuList();
  }, []);

  // Mostrar loading spinner mientras se carga
  if (!loaded) {
    return <div>Cargando...</div>;
  }

  // Mostrar mensaje de error si ocurre algún problema
  if (error) {
    return <div>{error}</div>;
  }

  // Componente que muestra la lista de menús
  return <ListCardMenu data={data} />;
}
