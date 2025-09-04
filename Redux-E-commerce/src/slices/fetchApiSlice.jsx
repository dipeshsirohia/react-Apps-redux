import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    products:[]
}

export const fetchApiSlice = createSlice({
    name:'api',
    initialState,
    reducers:{
       setApiData:(state,action)=>{
          state.products = action.payload
       }
    }
})


export const {setApiData} = fetchApiSlice.actions
export default fetchApiSlice.reducer