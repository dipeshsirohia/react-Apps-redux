import React from 'react'
import { Navigate } from 'react-router-dom'
const ProtectedRoute = ({children}) => {
    const isLogin = JSON.parse(localStorage.getItem('login'))
    if(!isLogin){
     return <Navigate to='/login'/>
    }
    else{
     return children
    }
}

export default ProtectedRoute
