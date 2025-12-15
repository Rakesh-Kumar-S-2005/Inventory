import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./slice";
const store = configureStore({
    devTools: true,
  reducer:{
    product:productReducer
  }
 })
 export default store;