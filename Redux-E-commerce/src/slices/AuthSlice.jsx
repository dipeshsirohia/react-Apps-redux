import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value:''
}

export const AuthSlice = createSlice({
    name:'auth',
    initialState,
    reducers:{
        setAuthentication:(state,action)=>{
            state.value = action.payload
        }
    }
})

export const {setAuthentication} = AuthSlice.actions
export default AuthSlice.reducer
