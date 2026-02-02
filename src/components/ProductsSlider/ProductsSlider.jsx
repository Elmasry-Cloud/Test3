import React, { useContext, useEffect, useState } from "react";
import "./ProductsSlider.modules.css";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { Autoplay, FreeMode, Pagination } from "swiper/modules";

import { useDispatch, useSelector } from "react-redux";
import { fetchPhonesProducts } from "./../../reduxStore/reduxSlices/productsSlice";
import { Link } from "react-router";
import Loader from "../Loader/Loader";
import { cartContext } from "../../context/CartContext";
import Products from "../Products/Products";

export default function ProductsSlider() {
  // const [added, setAdded] = useState(false);
  const [curentId, setCurentId] = useState();
  let dispatch = useDispatch();
  let { accessData, smartPhones } = useSelector((state) => state);

  let { cartItems, setCartItems, addItemToCart } = useContext(cartContext);

  async function addCart(productId) {
    setCurentId(productId);

    let res = await addItemToCart(productId);
    // console.log(res);
  }

  // console.log(cartItems);

  useEffect(() => {
    dispatch(fetchPhonesProducts());
  }, []);

  if (smartPhones.productPhonesData === null) {
    return <Loader />;
  }

  return (
    <>
      <div className="container mx-auto my-32 md:my-0">
        <h1 className="my-8 text-3xl font-bold">Products Slider:</h1>
        <Swiper
          // slidesPerView={5}
          spaceBetween={20}
          freeMode={true}
          loop={true}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 30,
            },
          }}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, FreeMode]}
          className="mySwiper"
        >
          {smartPhones?.productPhonesData?.map((item) => (
            <SwiperSlide key={item?.id}>
              <div>
                <Products
                  items={cartItems}
                  addFun={addCart}
                  currentProd={item}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-16">
          <h1 className="my-4 text-3xl font-bold">All Phones:</h1>
          <div className="grid sm:grid-cols-5 gap-8">
            {smartPhones?.productPhonesData?.map((item) => (
              <div key={item?.id}>
                <Products
                  items={cartItems}
                  addFun={addCart}
                  currentProd={item}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
