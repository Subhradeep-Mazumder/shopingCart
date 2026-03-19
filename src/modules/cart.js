import React, { useContext } from 'react';
import { CartContext } from "../store/cartContext";
import '../style.css';

export default function Cart() {
  const { cart, dispatch } = useContext(CartContext)
  return (
    <div className="cart_container">
      <h1>cart</h1>
      {cart.map((item) => <div>
        <img width="40" height="40" src={item.thumbnail} />
        <h7>{item.title}</h7>
        <div>
        <button onClick={()=>dispatch({type:"INCREASE", payload: item.id})}>+</button>
        {item.quantity}
        <button onClick={() => dispatch({type: "DECREASE",payload: item.id })}>-</button>
        </div>
      </div>
      )}
    </div>
  );
}
