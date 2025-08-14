import React from "react";
import {useCart} from "./CartContext";

export default function PlantCartItem({ item }) {
  const { updateQuantity } = useCart();
  return (
    <div className="cart-item">
      <p>
        {item.image} {item.name}
      </p>
      <div className="item-quantity">
        <button onClick={() => updateQuantity(item, -1)}>-</button>
        <p>{item.count}</p>
        <button onClick={() => updateQuantity(item, 1)}>+</button>
      </div>
    </div>
  );
}
