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
      const { IdProducto, IdCombo } = actionPayload; // Extrae las posibles IDs
      const newState = state.filter(
        (item) =>
          (item.IdProducto !== IdProducto && item.IdCombo !== IdCombo) // Filtra por ID específico
      );
      updateLocalStorage(newState); // Corrige para usar newState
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
export const getTotal = (state) => {
  return calculateTotal(state);
};
export const getCountItems = (state) => {
  return state.reduce((acc) => acc + 1, 0);
};