import {createSlice} from '@reduxjs/toolkit'
const initialState = {
    value:0,
}

export const addSlice = createSlice({
    name:'add',
    initialState, 
    reducers:{
        addition : (state)=>{
            state.value+=1
        },
        
        addbyAmount : (state,action)=>{
           state.value += Number(action.payload)
        },
    }
})

export const {addition,addbyAmount} = addSlice.actions

export default addSlice.reducer
