import React, { useContext, useEffect, useState } from "react";
import "./Fav.module.css";
import Products from "../Products/Products";
import { favContext } from "../../context/FavContext";
import { Link } from "react-router";

export default function Fav() {
  const [first, setfirst] = useState();
  const { favItems } = useContext(favContext);
  useEffect(() => {}, []);

  return (
    <>
      <div className="container mx-auto my-32 md:my-0">
        <div className="grid sm:grid-cols-5 gap-8">
          {favItems.map((item, index) => (
            <div key={index}>
              <Link
                to={`/productsdetails/${item?.id}`}
                className=" inline-block cursor-pointer"
              >
                <p className="added opacity-0 text-sm flex justify-center items-center gap-1 py-2">
                  <i className="fa-solid fa-check"></i>
                  In Cart
                </p>
                <div className="image">
                  <img src={item?.images[0]} alt={item?.title} />
                </div>
                <div className="info px-2 py-3">
                  <p className="font-semibold">{item?.title}</p>
                  <div className="star text-yellow-500 my-2">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half"></i>
                  </div>
                  <span className="price font-extrabold text-xl">
                    $ {item?.price}
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
