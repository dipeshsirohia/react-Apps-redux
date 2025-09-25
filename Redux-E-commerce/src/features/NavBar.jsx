import React, { useState,useEffect } from 'react'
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
   <div className="bg-slate-800 text-amber-50 p-4 flex justify-between items-center shadow-md sticky top-0 z-50 transition-all duration-300">
  {/* Left Section */}
  <div className="flex items-center space-x-6">
    <Link
      to="/"
      className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
    >
      Home
    </Link>
    <Link
      to="/cartPage"
      className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
    >
      Cart
    </Link>
    {!isAuth && (
      <Link
        to="/login"
        className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
      >
        Login
      </Link>
    )}
    {!isAuth && (
      <Link
        to="/signup"
        className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
      >
        Signup
      </Link>
    )}
    <div className="ml-4 w-56">
      <SearchBar />
    </div>
  </div>

  {/* Right Section */}
  <div className="flex items-center space-x-6">
    {isAuth && (
      <button className="flex flex-col items-center justify-center bg-white px-3 py-1 rounded-2xl shadow hover:bg-amber-200 hover:scale-105 transform transition-all duration-300">
        <span className="text-2xl">👤</span>
        <p className="text-sm text-black font-medium">{userName}</p>
      </button>
    )}

    <div className="hover:scale-105 transform transition-all duration-300">
      <Sort />
    </div>

    {isAuth && (
      <div className="hover:scale-105 transform transition-all duration-300">
        <Logout />
      </div>
    )}
  </div>
</div>

    </>
  )
}

export default NavBar
