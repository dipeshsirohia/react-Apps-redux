import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    value:10,
}
export  const subSlice=createSlice({
    name:'sub',
    initialState,
    reducers:{
      subtraction : (state)=>{
        state.value-=1;
      },
      subByAmount:(state,action)=>{
         state.value -= Number(action.payload)
      }
    }
 })

 export const {subtraction,subByAmount} = subSlice.actions
 export default subSlice.reducer