import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems:[]
}

export const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{
      setToCart:(state,action)=>{
        state.cartItems.push(action.payload)
      },
      removeCart:(state,action)=>{
        state.cartItems = state.cartItems.filter((el)=>el != action.payload)
      }
    }
})

export const {setToCart,removeCart} = cartSlice.actions
export default cartSlice.reducer