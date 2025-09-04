import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    value:"Hello good morning"
}

export const changeTextSlice = createSlice({
    name:'Text',
    initialState,
    reducers: {
      goodmorning:(state)=>{
        state.value = "Hello good morning"
      },
      goodnight:(state)=>{
        state.value = "Hello good Night"
      }
    }
})

export const {goodmorning,goodnight} = changeTextSlice.actions
export default changeTextSlice.reducer