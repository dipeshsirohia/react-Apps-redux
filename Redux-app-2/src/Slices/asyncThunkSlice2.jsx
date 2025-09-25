import {createAsyncThunk,createSlice} from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchUser = createAsyncThunk(
    'abc/fetchUser', async()=>{
      const xyz = await axios.get('https://fakestoreapi.com/users')
      return xyz.data
    }
)

export const userSlice = createSlice({
    name:'user',
    initialState:{
        users:[],
        loading:false,
        error:null,
    },
    extraReducers:(builder)=>{
       builder
          .addCase(fetchUser.pending,(state)=>{
            state.loading=true;
          })
          .addCase(fetchUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.users = action.payload
          })
          .addCase(fetchUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
          })
    }
})
 
export default userSlice.reducer