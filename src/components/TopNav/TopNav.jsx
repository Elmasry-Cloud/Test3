import React, { useContext, useEffect, useState } from "react";
import "./TopNav.modules.css";
import { Link } from "react-router";
import { cartContext } from "../../context/CartContext";
import { favContext } from "../../context/FavContext";

export default function TopNav() {
  const [first, setfirst] = useState();
  let { cartItems } = useContext(cartContext);
  let { favItems } = useContext(favContext);
  useEffect(() => {}, []);

  return (
    <>
      <div className="container bg-white mx-auto py-8 flex items-center justify-between flex-col md:flex-row gap-5 md:gap-0 px-16">
        <Link to="/" className="logo flex items-center gap-6">
          <i className="fa-solid fa-cart-shopping fa-lg shop-logo relative fa-2xl text-white z-10"></i>
          <p className=" font-extrabold text-2xl">
            Masr <br /> <span className="font-bold text-lg">Store</span>
          </p>
        </Link>
        <div className="search relative flex items-center">
          <input
            type="text"
            name="search"
            id="search"
            placeholder="search for product"
            className="sm:w-[400px]  focus:outline-0 focus:border-0 px-4 py-2"
          />
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>
        <div className="icons flex items-center gap-6 cursor-pointer">
          <div className="line relative p-2">
            <i className="fa-solid fa-heart fa-xl"></i>
            <span>{favItems?.length}</span>
          </div>
          <div className="line relative p-2 cursor-pointer">
            <Link
              to={"/cart"}
              className="fa-solid fa-cart-shopping fa-xl"
            ></Link>
            <span>{cartItems?.length}</span>
          </div>
        </div>
      </div>
    </>
  );
}
