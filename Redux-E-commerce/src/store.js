import { configureStore } from "@reduxjs/toolkit";
import apiReducer from './slices/fetchApiSlice'
import cartReducer from './slices/cartSlice'
import categoryReducer from './slices/categorySlice'
import searchReducer from './slices/searchSlice'
import sortReducer from './slices/sortSlice'
import authReducer from './slices/AuthSlice'
export const store = configureStore({
    reducer:{
     api:apiReducer,
     cart:cartReducer,
     category:categoryReducer,
     search:searchReducer,
     sort:sortReducer,
     auth:authReducer,
    }
})