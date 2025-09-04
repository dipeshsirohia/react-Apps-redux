import { createSlice } from "@reduxjs/toolkit";

const initialState={
  value:1,
}


export const mulSlice=createSlice({
    name:'mul',
    initialState,
    reducers:{
      multiplication:(state)=>{
        state.value*=2
      },

      mulbyAmount:(state,action)=>{
         state.value *= action.payload
      }
    }
})

export const {multiplication,mulbyAmount} = mulSlice.actions
export default mulSlice.reducer