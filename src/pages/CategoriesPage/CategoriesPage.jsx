import React, { useEffect, useState } from "react";
import "./CategoriesPage.module.css";
import Categories from "../../components/Categories/Categories";

export default function CategoriesPage() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <Categories />
    </>
  );
}
