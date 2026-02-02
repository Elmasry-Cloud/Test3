import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/Layout/Layout.jsx";
import HomePage from "./pages/HomePage/HomePage.jsx";
import ProductsPage from "./pages/ProductsPage/ProductsPage.jsx";
import ProductsDetailsPage from "./pages/CategoriesPage/ProductsDetailsPage/ProductsDetailsPage.jsx";
import CategoriesPage from "./pages/CategoriesPage/CategoriesPage.jsx";
import NotFound from "./components/NotFound/NotFound.jsx";
import { Provider } from "react-redux";
import { store } from "./reduxStore/store.js";
import CartPage from "./pages/CartPage/CartPage.jsx";
import FavPage from "./pages/FavPage/FavPage.jsx";
import CartProvider from "./context/CartContext.jsx";
import FavContextProvider from "./context/FavContext.jsx";
import { AnimatePresence } from "framer-motion";

const rout = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "productsdetails/:id", element: <ProductsDetailsPage /> },
      { path: "categories", element: <CategoriesPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "fav", element: <FavPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <AnimatePresence mode="wait">
    <CartProvider>
      <FavContextProvider>
        <Provider store={store}>
          <RouterProvider router={rout}>
            <StrictMode>
              <App />
            </StrictMode>
          </RouterProvider>
        </Provider>
      </FavContextProvider>
    </CartProvider>
  </AnimatePresence>
);
