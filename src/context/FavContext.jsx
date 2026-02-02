import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const favContext = createContext();

export default function FavContextProvider({ children }) {
  const [favItems, setFavItems] = useState(() => {
    let favDataSaved = localStorage.getItem("wishItems");
    return favDataSaved ? JSON.parse(favDataSaved) : [];
  });

  async function addToFav(item) {
    // console.log(item);
    let favProduct = await axios
      .get(`https://dummyjson.com/products/${item?.id}`)
      .then(({ data }) => {
        // console.log(data);

        return data;
      })
      .catch((err) => console.log(err));

    setFavItems((prev) => {
      if (prev.some((el) => el.id == item?.id)) {
        // console.log("hass been added");

        return prev;
      } else {
        // console.log("added");
        return [...prev, item];
      }
    });
    return favProduct;
  }

  function removeFavItem(productId) {
    // let dataClone = [...favItems];
    // let data = dataClone.filter((item) => item.id !== product?.id);
    // setFavItems(data);
    setFavItems((prev) => prev.filter((el) => el.id !== productId));
  }

  useEffect(() => {
    localStorage.setItem("wishItems", JSON.stringify(favItems));
  }, [favItems]);
  return (
    <>
      <favContext.Provider
        value={{ favItems, setFavItems, addToFav, removeFavItem }}
      >
        {children}
      </favContext.Provider>
    </>
  );
}
