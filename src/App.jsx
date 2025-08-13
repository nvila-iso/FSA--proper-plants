import { useState } from "react";
import "./index.css";
import PlantGrid from "./components/PlantGrid";
import PlantCart from "./components/PlantCart";

export default function App() {
  const [cart, setCart] = useState([]);

  // add item to cart
  const addCartItem = (item) => {
    const foundItem = cart.find((cartItem) => cartItem.id === item.id);

    if (foundItem) {
      updateQuantity(foundItem, 1);
    } else {
      const newCart = [...cart, { ...item, count: 1 }];
      setCart(newCart);
    }
  };
  // update cart
  const updateQuantity = (item, num) => {
    const newCart = [...cart];
    const targetItem = newCart.find((cartItem) => cartItem.id === item.id);

    if (targetItem.count + num <= 0) {
      removeItem(item);
    } else {
      targetItem.count += num;
      setCart(newCart);
    }
  };

  // remove item from cart
  const removeItem = (item) => {
    const newCart = [...cart].filter((cartItem) => cartItem.id !== item.id);
    setCart(newCart);
  };

  return (
    <>
      <header>
        <h1>Plant Prop</h1>
      </header>
      <main>
        <PlantGrid addCartItem={addCartItem} />
        <PlantCart cart={cart} updateQuantity={updateQuantity} />
      </main>
    </>
  );
}
