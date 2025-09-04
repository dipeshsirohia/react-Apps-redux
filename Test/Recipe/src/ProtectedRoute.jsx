import React from 'react'
import {Navigate} from 'react-router-dom'
const ProtectedRoute = ({children,login}) => {
  
    if(!login){
        return <Navigate to='/login' />
    }else{
        return children
    }
}

export default ProtectedRoute
