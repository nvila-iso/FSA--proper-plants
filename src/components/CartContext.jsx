import { createContext, useContext, useState } from "react";
const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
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
    const newCart = cart.filter((cartItem) => cartItem.id !== item.id);
    setCart(newCart);
  };

  // All functions & state available to consumers
  const value = {
    cart,
    addCartItem,
    updateQuantity,
    removeItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
