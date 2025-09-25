import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';

export const fetchProduct = createAsyncThunk(
    'product/fetch',async ()=>{
        const response = await axios.get(`https://fakestoreapi.com/products`);
        console.log(response.data)
        return response.data
    }
);

const productSlice = createSlice({
    name:'products',
    initialState:{
        product:[],
        loading:false,
        error:null,
        
    },

    extraReducers:(builder)=>{
    builder
       .addCase(fetchProduct.pending,(state)=>{
        state.loading=true;
       })
       
       .addCase(fetchProduct.fulfilled,(state,action)=>{
        state.loading=false;
        state.product = action.payload;
       })
       .addCase(fetchProduct.rejected,(state,action)=>{
        state.loading=false;
        state.error = action.payload;
       })
}
})

export default productSlice.reducer;
