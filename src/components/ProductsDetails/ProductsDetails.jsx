import React, { useContext, useEffect, useState } from "react";
import "./ProductsDetails.modules.css";
import axios from "axios";
import Loader from "../Loader/Loader";
import { cartContext } from "../../context/CartContext";

export default function ProductsDetails({ productId }) {
  const [data, setData] = useState(null);
  const [add, setAdd] = useState(false);
  // console.log(productId);
  // let id = productId;

  async function getDetails() {
    // https://dummyjson.com/products/1
    let dataDetails = await axios
      .get(`https://dummyjson.com/products/${productId}`)
      .then(({ data }) => data)
      .catch((err) => console.log(err));
    setData(dataDetails);
  }

  let { cartItems, setCartItems, addItemToCart } = useContext(cartContext);

  async function addCart(productId) {
    // setCurentId(productId);
    let res = await addItemToCart(productId);
    setAdd(true);
    // console.log(res);
  }

  function hasAdded() {
    setAdd(cartItems?.some((i) => i.id == productId));
  }
  // console.log(add);
  // console.log(cartItems?.some((i) => i.id == productId));

  useEffect(() => {
    getDetails();
    hasAdded();
  }, []);

  if (data === null) {
    return <Loader />;
  }

  return (
    <>
      <div className={`pro ${add ? "inCart" : ""}`}>
        <div className="mt-32 md:mt-0">
          <div className="row grid lg:grid-cols-3 gap-10">
            <div className="left ">
              <div className="image">
                <img
                  id="big-image"
                  className=" object-contain"
                  src={data?.images[0]}
                  alt={data?.title}
                />
              </div>
              <div className="small-image mt-4 flex items-center gap-2">
                {data?.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={data?.title}
                    className="h-[100px] object-contain cursor-pointer"
                    onClick={() =>
                      document
                        .getElementById("big-image")
                        .setAttribute("src", img)
                    }
                  />
                ))}
              </div>
            </div>
            <div className="right lg:col-span-2 p-4">
              <span className="text-2xl font-extrabold">{data?.title}</span>
              <div className="star text-yellow-500 my-4">
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star-half"></i>
              </div>
              <span className="price font-extrabold text-xl">
                $ {data?.price}
              </span>
              <p className="my-4">
                Availability: <span>{data?.availabilityStatus}</span>
              </p>
              <p>
                Brand: <span>{data?.brand}</span>
              </p>
              <h4 className="my-4 text-gray-600">{data?.description}</h4>
              <span className="text-2xl block">
                Hurry Up! Only 60 products left in stock.
              </span>
              <button onClick={() => addCart(data?.id)} className={`btn my-4`}>
                {add ? "item in cart" : "Add To Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
