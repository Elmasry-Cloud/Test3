import React, { useEffect, useState } from "react";
import "./FavPage.module.css";
import Fav from "../../components/Fav/Fav";
import PageTranstion from "../../components/PageTranstion/PageTranstion";

export default function FavPage() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <PageTranstion>
        <Fav />
      </PageTranstion>
    </>
  );
}
