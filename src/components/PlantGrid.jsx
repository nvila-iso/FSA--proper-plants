import React from "react";
import PLANTS from "../data";
import PlantCard from "./PlantCard";
import { useCart } from "./CartContext";

export default function PlantGrid({}) {
  const { addCartItem } = useCart();
  return (
    <div className="plant-container">
      <h2>Plants</h2>
      <div className="plant-grid">
        {PLANTS.map((plant, index) => (
          <PlantCard key={index} plant={plant} addCartItem={addCartItem} />
        ))}
      </div>
    </div>
  );
}

// addCartItem={addCartItem}
