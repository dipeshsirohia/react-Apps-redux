import {configureStore} from '@reduxjs/toolkit'
import fakeReducer from './Slices/fakeSlice'
import userReducer from './Slices/dummySlice'
export const store = configureStore({
    reducer:{
     products:fakeReducer,
     users:userReducer,
    }
})