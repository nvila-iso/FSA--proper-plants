import React from "react";
import PLANTS from "../data";
import PlantCard from "./PlantCard";

export default function PlantGrid({ addCartItem }) {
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
