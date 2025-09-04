import { createSlice } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";

const initialState = {
    value:50,
}

export const divSlice = createSlice({
    name:'div',
    initialState,
    reducers:{
        division:(state)=>{
            state.value /= 2
        },

        divByAmount:(state,action)=>{
            state.value  /= action.payload
        }
    }
})

export const {division,divByAmount} = divSlice.actions

export default divSlice.reducer
