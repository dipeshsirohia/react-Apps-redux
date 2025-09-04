import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    user:null,
}

export const authSlice = createSlice({
    name:'auth',
    initialState,
    reducers:{
        signup:(state,action)=>{
          state.user=action.payload
        },
        login:(state,action)=>{

        }
    }
})

export const {signup,login} = authSlice.actions
export default authSlice.reducer