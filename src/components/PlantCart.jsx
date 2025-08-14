import React from "react";
import PlantCartItem from "./PlantCartItem";
import { useCart } from "./CartContext";

const PlantCart = ({}) => {
  const { cart } = useCart();
  return (
    <div className="cart-container">
      <h2>Cart</h2>
      <div className="cart">
        {cart.map((cartItem) => (
          <PlantCartItem key={cartItem.id} item={cartItem} />
        ))}
      </div>
    </div>
  );
};

export default PlantCart;
