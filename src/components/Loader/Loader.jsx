import React, { useEffect, useState } from "react";
import "./Loader.modules.css";
import { PacmanLoader } from "react-spinners";

export default function Loader() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <div className="loader flex items-center justify-center">
      <PacmanLoader color="#0090f0" />
    </div>
  );
}
