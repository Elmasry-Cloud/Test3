import React, { useEffect, useState } from "react";
import "./CartPage.module.css";
import Cart from "../../components/Cart/Cart";
import PageTranstion from "../../components/PageTranstion/PageTranstion";

export default function CartPage() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <PageTranstion>
        <Cart />
      </PageTranstion>
    </>
  );
}
