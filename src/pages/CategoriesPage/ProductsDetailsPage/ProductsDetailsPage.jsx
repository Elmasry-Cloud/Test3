import React, { useEffect, useState } from "react";
import "./ProductsDetailsPage.module.css";
import ProductsDetails from "../../../components/ProductsDetails/ProductsDetails";
import { useParams } from "react-router";

export default function ProductsDetailsPage() {
  const [first, setfirst] = useState();
  let { id } = useParams();
  // console.log(id);

  useEffect(() => {}, []);

  return (
    <>
      <ProductsDetails productId={id} />
    </>
  );
}
