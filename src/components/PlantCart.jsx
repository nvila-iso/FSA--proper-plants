import React from "react";
import PlantCartItem from "./PlantCartItem";

const PlantCart = ({ cart, updateQuantity }) => {
  return (
    <div className="cart-container">
      <h2>Cart</h2>
      <div className="cart">
        {cart.map((cartItem) => (
          <PlantCartItem
            key={cartItem.id}
            item={cartItem}
            updateQuantity={updateQuantity}
          />
        ))}
      </div>
    </div>
  );
};

export default PlantCart;
