import React from "react";

export default function PlantCartItem({ item, updateQuantity }) {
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
