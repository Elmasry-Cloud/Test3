import React, { useEffect, useState } from "react";
import "./Layout.module.css";
import { Outlet } from "react-router";
import TopNav from "../TopNav/TopNav";
import BottomNav from "../BottomNav/BottomNav";
import Footer from "../Footer/Footer";
import PageTranstion from "../PageTranstion/PageTranstion";

export default function Layout() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <PageTranstion>
        <div className="fixed w-full z-50">
          <TopNav />
          <BottomNav />
        </div>
        <div className="xl:px-8 container mx-auto py-60">
          <Outlet />
        </div>
        <Footer />
      </PageTranstion>
    </>
  );
}
