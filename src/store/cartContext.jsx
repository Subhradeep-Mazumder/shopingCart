import { createContext, useReducer } from 'react';
import {addToCart, increaseItem, decreaseItem} from '../utills/helper/cartHelpers';

export const CartContext = createContext();

const initialState = {
  cart: [],
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return { ...state, cart: addToCart(state.cart, action.payload) };
    case 'REMOVE':
      return {
        ...state,
        cart: state.cart.filter((i) => i.id !== action.payload),
      };
    case 'INCREASE':
      return { ...state, cart: increaseItem(state.cart, action.payload) };
    case 'DECREASE':
      return { ...state, cart: decreaseItem(state.cart, action.payload) };
    default:
      return state;
  }
}
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ cart: state.cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
