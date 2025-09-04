import { createSlice } from "@reduxjs/toolkit";

const initialState = {
   products:[]
}

export const fetchApiSlice = createSlice({
    name:'api',
    initialState,
    reducers:{
       fetchData:(state,action)=>{
        state.products = action.payload
       }
    }
})

export const {fetchData} = fetchApiSlice.actions
 export default  fetchApiSlice.reducer