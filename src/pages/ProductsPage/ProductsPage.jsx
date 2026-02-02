import React, { useEffect, useState } from "react";
import "./ProductsPage.module.css";
import ProductsSlider from "../../components/ProductsSlider/ProductsSlider";
import PageTranstion from "../../components/PageTranstion/PageTranstion";

export default function ProductsPage() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <PageTranstion>
        <ProductsSlider />
      </PageTranstion>
    </>
  );
}
