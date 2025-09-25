import {configureStore} from '@reduxjs/toolkit'
import  addReducer from './Slices/addSlice' 
import  subReducer from './Slices/subSlice' 
import  mulReducer from './Slices/mulSlice'
import divReducer from './Slices/divSlice'
import authReducer from './Slices/AuthSlice'
import apiReducer from './Slices/fetchApiSlice'
import productReducer from './Slices/asyncThunkSlice'
import userReducer from './Slices/asyncThunkSlice2'
export const store = configureStore({
    reducer:{
        add:addReducer,
        sub:subReducer,
        mul:mulReducer,
        div:divReducer,
        auth:authReducer,
        api:apiReducer,
        products:productReducer,
        user:userReducer,
    },
})