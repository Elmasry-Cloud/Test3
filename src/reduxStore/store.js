import { configureStore } from "@reduxjs/toolkit";
import { phoneReducer } from "./reduxSlices/productsSlice";
import { accessReducer } from "./reduxSlices/accessoriesSlice";

export const store = configureStore({
  reducer: {
    smartPhones: phoneReducer,
    accessData: accessReducer,
  },
});
