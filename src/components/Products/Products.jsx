import React, { useContext, useEffect, useState } from "react";
import "./Products.module.css";
import { data, Link } from "react-router";
import { favContext } from "../../context/FavContext";
import toast, { Toaster } from "react-hot-toast";

export default function Products({ items, addFun, currentProd }) {
  const [added, setAdded] = useState(false);
  const [curPro, setCurPro] = useState(false);

  const { favItems, setFavItems, addToFav, removeFavItem } =
    useContext(favContext);

  async function addItemToFav(item) {
    if (added) {
      setAdded(false);
      console.log("hass been removed");
      removeFavItem(item?.id);
      toast.error("Item removed from WishList.");
    } else {
      setAdded(true);
      let data = await addToFav(item);
      setCurPro(data);
      // console.log(data);

      toast.success("Item added to WishList.", {
        style: {
          padding: "16px",
          color: "#0090f0",
        },
        iconTheme: {
          primary: "#07fb07",
        },
      });
      console.log("added");
    }
    // console.log(added);
    // setAdded(add);
  }

  // console.log(added);

  // console.log(items);
  // console.log(addFun);
  // console.log(cartItems);

  useEffect(() => {}, []);

  return (
    <>
      <Toaster position="bottom-right" reverseOrder={false} />
      <div
        className={`content relative overflow-hidden pro ${
          items?.some((i) => i.id === currentProd?.id) ? "inCart" : ""
        } ${favItems?.some((fav) => fav.id === curPro?.id) ? "inFav" : ""}`}
      >
        <Link
          to={`/productsdetails/${currentProd?.id}`}
          className=" inline-block cursor-pointer"
        >
          <p className="added opacity-0 text-sm flex justify-center items-center gap-1 py-2">
            <i className="fa-solid fa-check"></i>
            In Cart
          </p>
          <div className="image">
            <img src={currentProd?.images[0]} alt={currentProd?.title} />
          </div>
          <div className="info px-2 py-3">
            <p className="font-semibold">{currentProd?.title}</p>
            <div className="star text-yellow-500 my-2">
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star-half"></i>
            </div>
            <span className="price font-extrabold text-xl">
              $ {currentProd?.price}
            </span>
          </div>
        </Link>
        <div className="icon flex flex-col gap-2 absolute top-1/2 translate-[-50%]">
          <i
            onClick={() => addItemToFav(currentProd)}
            className={`fa-solid fa-heart heart fa-lg cursor-pointer h-[40px] `}
          ></i>
          <i
            onClick={() => addFun(currentProd?.id)}
            className="fa-solid fa-cart-shopping shopping fa-lg cursor-pointer h-[40px] rounded-2xl"
          ></i>
        </div>
      </div>
    </>
  );
}
