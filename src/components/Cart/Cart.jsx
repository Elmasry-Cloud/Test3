import React, { useContext, useEffect, useState } from "react";
import "./Cart.modules.css";
import { cartContext } from "./../../context/CartContext";
import Loader from "../Loader/Loader";

export default function Cart() {
  const [first, setfirst] = useState();

  let { cartItems, deleteItem, incUpdate, decUpdate } = useContext(cartContext);
  console.log(cartItems);

  function deleteItemCart(index) {
    let data = deleteItem(index);
    console.log(index);
  }
  function plusUpdate(index) {
    let data = incUpdate(index);
  }
  function minusUpdate(index) {
    let data = decUpdate(index);
  }

  useEffect(() => {}, []);

  return (
    <>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-48 md:mt-0 max-h-[500px]">
        <span className="text-4xl font-bold block mb-8">Cart:</span>
        {cartItems ? (
          <table className=" text-sm text-center box-shadow w-3/4 mx-auto">
            <thead className="text-xs text-gray-700 uppercase">
              <tr>
                <th scope="col" className="px-16 py-3">
                  <span className="sr-only">Image</span>
                </th>
                <th scope="col" className="px-6 py-3">
                  Product
                </th>
                <th scope="col" className="px-6 py-3">
                  Qty
                </th>
                <th scope="col" className="px-6 py-3">
                  Price
                </th>
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {cartItems?.length == 0 ? (
                <tr>
                  <td className="text-center text-3xl py-4">Cart is empty:</td>
                </tr>
              ) : (
                <>
                  {cartItems?.map((item, index) => (
                    <tr
                      key={index}
                      className="bg-white border-b border-gray-200"
                    >
                      <td className="p-4 w-8">
                        <img
                          src={item?.images[0]}
                          className="w-16 md:w-32 max-w-full max-h-full"
                          alt={item?.title}
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900">
                        {item?.title}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center">
                          <button
                            className="inline-flex items-center justify-center cursor-pointer h-6 w-6 p-1 me-3 text-sm font-medium  rounded-full border-2 border-gray-900"
                            onClick={() =>
                              item?.count <= 1
                                ? deleteItemCart(index)
                                : minusUpdate(index)
                            }
                            type="button"
                          >
                            <i className="fa-solid fa-minus"></i>
                          </button>
                          <div>
                            <span
                              type="number"
                              id="count"
                              className="bg-gray-50 w-14 border border-gray-300 font-bold text-sm rounded-lg block px-2.5 py-1"
                            >
                              {item?.count}
                            </span>
                          </div>
                          <button
                            className="inline-flex items-center justify-center cursor-pointer h-6 w-6 p-1 ms-3 text-sm font-medium  rounded-full border-2 border-gray-900"
                            onClick={() => plusUpdate(index)}
                            type="button"
                          >
                            <i className="fa-solid fa-plus"></i>
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900">
                        $ {item?.price}
                      </td>
                      <td className="px-6 py-4">
                        <a
                          href="#"
                          onClick={() => deleteItemCart(index)}
                          className="font-medium text-red-600"
                        >
                          Remove
                        </a>
                      </td>
                    </tr>
                  ))}
                </>
              )}
            </tbody>
          </table>
        ) : (
          <Loader />
        )}
      </div>
    </>
  );
}
