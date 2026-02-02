import React, { useEffect, useState } from "react";
import "./BottomNav.modules.css";
import { Link, NavLink } from "react-router";

export default function BottomNav() {
  const [first, setfirst] = useState();

  let types = ["smartphones", "mobile-accessories"];

  function navCat() {}

  useEffect(() => {}, []);

  return (
    <>
      <nav className="text-white flex items-center justify-between container mx-auto py-4 flex-col md:flex-row gap-5 md:gap-0 px-16">
        <div className="left cursor-pointer relative">
          <div
            className="line flex items-center gap-4"
            onClick={() =>
              document.querySelector(".line-2").classList.contains("hidden")
                ? document
                    .querySelector(".line-2")
                    .classList.replace("hidden", "block")
                : document
                    .querySelector(".line-2")
                    .classList.replace("block", "hidden")
            }
          >
            <i className="fa-solid fa-bars"></i>
            <h3>Browse Category</h3>
            <i className="fa-solid fa-caret-down"></i>
          </div>
          <div className="line-2 hidden absolute start-0 end-0 text-black pt-4 z-10">
            <ul>
              {types.map((item, index) => (
                <li key={index} className="mt-4 px-2 border-b-2 pb-2">
                  <Link to={`/products`}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="links flex items-center gap-4">
          <li>
            <NavLink to={"/"} className="py-4 px-2">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to={"/categories"} className="py-4 px-2">
              Category
            </NavLink>
          </li>
          <li>
            <NavLink to={"/products"} className="py-4 px-2">
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to={"/cart"} className="py-4 px-2">
              Cart
            </NavLink>
          </li>
          <li>
            <NavLink to={"/fav"} className="py-4 px-2">
              Wishlist
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}
