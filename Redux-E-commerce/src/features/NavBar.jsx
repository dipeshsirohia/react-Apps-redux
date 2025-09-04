import React, { useState,useEffect, use } from 'react'
import { Link } from 'react-router-dom'
import Logout from './Logout'
import SearchBar from './SearchBar'
import Sort from './Sort'
import useFormat from '../hooks/useFormat'
import { useSelector } from 'react-redux'
const NavBar = () => {
   const {format,ChangeFormat} = useFormat()
   console.log(">>>",format)
   const isAuth = useSelector((state)=>state.auth.value)
   if(isAuth){
   var userName= JSON.parse(localStorage.getItem('login')).username
   console.log(userName)
   }
  console.log(isAuth)             
  return (
    <>
    <div className='bg-slate-600 flex text-amber-50 p-4 justify-between'>
       <div className='bg-slate-600 flex text-amber-50 p-1 space-x-5'>
        <Link to='/'>Home</Link>
        <Link to='/cartPage'>Cart</Link>
        {!isAuth && <Link to='/login'>Login</Link>}
        {!isAuth && <Link to='/signup'>signup</Link>}
        <SearchBar/>
       </div>
       <div className='flex  space-x-5'>
        {isAuth && <button className='text-2xl bg-white rounded text-black' >👤<p className='text-sm'>{userName}</p></button>}
        <Sort/>
        {isAuth && <Logout/>}
        
       </div>
    </div>

    </>
  )
}

export default NavBar
