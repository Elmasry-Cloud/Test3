import React, { useEffect } from "react";
import "./HomePage.module.css";
import { useDispatch, useSelector } from "react-redux";
import Products from "./../../components/Products/Products";
import { fetchPhonesProducts } from "../../reduxStore/reduxSlices/productsSlice";
import { fetchAccessoriesProducts } from "../../reduxStore/reduxSlices/accessoriesSlice";
import ProductsSlider from "../../components/ProductsSlider/ProductsSlider";
import HomeSlider from "../../components/HomeSlider/HomeSlider";
import PageTranstion from "../../components/PageTranstion/PageTranstion";
// import axios from "axios";

export default function HomePage() {
  //   const [first, setfirst] = useState();
  // let y = useSelector((state) =>
  //   console.log(state.smartPhones.productPhonesData)
  // );
  // let x = useSelector((state) =>
  //   console.log(state.accessData.productAccessoriesData)
  // );
  // let y = useSelector((state) => console.log(state));
  // let dispatch = useDispatch();
  // console.log(x);
  // async function getdata() {
  //   let date = await axios.get(
  //     `https://dummyjson.com/products/category/smartphones`
  //   );
  //   console.log(date);
  // }
  // // getdata();

  useEffect(() => {
    // dispatch(fetchPhonesProducts(), fetchAccessoriesProducts());
    // dispatch(fetchAccessoriesProducts());
  }, []);

  return (
    <div className="container mx-auto">
      <PageTranstion>
        HomePage
        <HomeSlider />
        <ProductsSlider />
      </PageTranstion>
    </div>
  );
}
