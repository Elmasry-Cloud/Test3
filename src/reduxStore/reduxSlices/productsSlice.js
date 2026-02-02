import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPhonesProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    let data = await axios.get(
      `https://dummyjson.com/products/category/smartphones`
    );
    return data?.data.products;
  }
);

const initialState = {
  value: 10,
  productPhonesData: null,
};

export const productsSlice = createSlice({
  name: "products",
  initialState,
  extraReducers: (bulder) => {
    bulder.addCase(fetchPhonesProducts.fulfilled, (state, action) => {
      //   state.productData.push(action.payload);
      state.productPhonesData = action.payload;
      //   console.log(action.payload);
    });
  },
});

export let phoneReducer = productsSlice.reducer;
