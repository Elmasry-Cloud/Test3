import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  productAccessoriesData: null,
};

export const fetchAccessoriesProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    let data = await axios.get(
      `https://dummyjson.com/products/category/mobile-accessories`
    );
    return data?.data.products;
  }
);

export const accessSlice = createSlice({
  name: "products",
  initialState,
  extraReducers: (bulder) => {
    bulder.addCase(fetchAccessoriesProducts.fulfilled, (state, action) => {
      //   state.productData.push(action.payload);
      state.productAccessoriesData = action.payload;
      //   console.log(action.payload);
    });
  },
});

export let accessReducer = accessSlice.reducer;
