import React, { useEffect, useState } from "react";
import "./PageTranstion.modules.css";
import { motion } from "framer-motion";

export default function PageTranstion({ children }) {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, top: 80 }}
        animate={{ opacity: 1, top: 0 }}
        exit={{ opacity: 0, top: -80 }}
        transition={{ duration: 1.5 }}
      >
        {children}
      </motion.div>
    </>
  );
}
