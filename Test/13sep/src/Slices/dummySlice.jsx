import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';

export const fetchUser = createAsyncThunk(
    'user/fetch',async ()=>{
        const response = await axios.get(`https://dummyjson.com/comments`);
        console.log(response)
        return response.data.comments
    }
);

const userSlice = createSlice({
    name:'users',
    initialState:{
        user:[],
        userloading:false,
        usererror:null,
        
    },

    extraReducers:(builder)=>{
    builder
       .addCase(fetchUser.pending,(state)=>{
        state.userloading=true;
       })
       
       .addCase(fetchUser.fulfilled,(state,action)=>{
        state.userloading=false;
        state.user = action.payload;
       })
       .addCase(fetchUser.rejected,(state,action)=>{
        state.userloading=false;
        state.usererror = action.payload;
       })
}
})

export default userSlice.reducer;
