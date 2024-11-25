export const cartInitialState = JSON.parse(localStorage.getItem('cart')) || [];
export const CART_ACTION = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  CLEAN_CART: 'CLEAN_CART',
};

//Actualizar localstorage
export const updateLocalStorage = (state) => {
  localStorage.setItem('cart', JSON.stringify(state));
};

// Función para calcular el subtotal de cada ítem
const calculateSubtotal = (item) => item.Precio;

//Funcion para sumar el total de iba
const calcularTotalIVA = (cart) =>
  cart.reduce((acc, item) => acc + item.TotalIVA * item.Cantidad, 0);

// Función para calcular el total del carrito
const calculateTotal = (cart) =>
  cart.reduce((acc, item) => acc + item.PrecioVenta * item.Cantidad, 0);


//Reducer carrito de compras
//state: estado previo
//retorna un nuevo estado
export const cartReducer = (state, action) => {
  
  //type: acción a realizar para cambiar el estado
  //payload: datos que necesita la acción
  const { type: actionType, payload: actionPayload } = action;
  switch (actionType) {
    //Agregar un item a la compra
    case CART_ACTION.ADD_ITEM: {
      const { type } = actionPayload; // Asegúrate de incluir un campo `type` (combo/producto) en el payload.
    
      // Identificar si es un Combo o un Producto
      const isCombo = type === "combo";
    
      // Determina el campo único (IdCombo o IdProducto)
      const itemId = isCombo ? actionPayload.IdCombo : actionPayload.IdProducto;
    
      // Verifica si ya está en el carrito
      const PedidoInCart = state.findIndex(
        (item) => (isCombo ? item.IdCombo : item.IdProducto) === itemId
      );
    
      if (PedidoInCart >= 0) {
        // Copia el estado actual
        const newState = structuredClone(state);
    
        // Incrementa la cantidad y recalcula el subtotal
        newState[PedidoInCart].Cantidad += 1;
        newState[PedidoInCart].Subtotal = calculateSubtotal(newState[PedidoInCart]);
    
        // Actualiza el localStorage
        updateLocalStorage(newState);
    
        return newState;
      }
    
      // Si no existe, agrega uno nuevo
      const newState = [
        ...state,
        {
          ...actionPayload,
          Cantidad: 1,
          Subtotal: calculateSubtotal({ ...actionPayload, Cantidad: 1 }),
        },
      ];
    
      // Actualiza el localStorage
      updateLocalStorage(newState);
    
      return newState;
    }    
    //Eliminar item de la compra
    case CART_ACTION.REMOVE_ITEM: {
      const { IdProducto, IdCombo, type } = actionPayload; // Usa las propiedades existentes
      
      // Filtra los ítems según su tipo y su identificador único
      const newState = state.filter((item) => {
        if (type === 'combo') {
          return item.IdCombo !== IdCombo; // Elimina solo el combo con el ID especificado
        } else {
          return item.IdProducto !== IdProducto; // Elimina solo el producto con el ID especificado
        }
      });
    
      updateLocalStorage(newState); // Actualiza el localStorage
      return newState;
    }
    
    
    //Eliminar el carrito completo
    case CART_ACTION.CLEAN_CART: {
      updateLocalStorage([]);
      return [];
    }
    default:
      return state;
  }
};
export const getIVa = (state) => {
  return calcularTotalIVA(state)
};
export const getTotal = (state) => {
  return calculateTotal(state);
};
export const getCountItems = (state) => {
  return state.reduce((acc) => acc + 1, 0);
};