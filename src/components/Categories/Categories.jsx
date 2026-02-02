import React, { useEffect, useState } from "react";
import "./Categories.module.css";

export default function Categories() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <div className="container mx-auto my-32 md:my-0">
        <h1 className="my-8 text-3xl font-bold">Categories:</h1>
      </div>
    </>
  );
}
