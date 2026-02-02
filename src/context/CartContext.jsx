import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const cartContext = createContext();

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedItems = localStorage.getItem("cartPhone");
    return savedItems ? JSON.parse(savedItems) : [];
  });

  async function addItemToCart(productId) {
    let cartProduct = await axios
      .get(`https://dummyjson.com/products/${productId}`)
      .then(({ data }) => {
        toast.success("Item added to Cart.", {
          style: {
            padding: "16px",
            color: "#0090f0",
          },
          iconTheme: {
            primary: "#07fb07",
          },
        });
        return data;
      })
      .catch((err) => console.log(err));
    // console.log(cartProduct);
    setCartItems((prev) => [...prev, { ...cartProduct, count: 1 }]);
    return cartProduct;
  }

  function deleteItem(index) {
    let dataClone = [...cartItems];
    dataClone.splice(index, 1);
    setCartItems(dataClone);
  }

  const incUpdate = (index) => {
    console.log(index);
    let incClone = [...cartItems];
    incClone[index].count += 1;
    setCartItems(incClone);
  };

  function decUpdate(index) {
    let decClone = [...cartItems];
    decClone[index].count -= 1;
    setCartItems(decClone);
  }

  useEffect(() => {
    localStorage.setItem("cartPhone", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <>
      <cartContext.Provider
        value={{
          cartItems,
          setCartItems,
          addItemToCart,
          deleteItem,
          incUpdate,
          decUpdate,
        }}
      >
        {children}
      </cartContext.Provider>
    </>
  );
}
