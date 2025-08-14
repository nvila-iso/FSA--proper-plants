import "./index.css";
import PlantGrid from "./components/PlantGrid";
import PlantCart from "./components/PlantCart";
import { useState } from "react";

export default function App() {
  return (
    <>
      <header>
        <h1>Plant Prop</h1>
      </header>
      <main>
        <PlantGrid />
        <PlantCart />
      </main>
    </>
  );
}

//addCartItem={addCartItem}
//cart={cart} updateQuantity={updateQuantity}
