import React from 'react'
import { useDispatch } from 'react-redux'
import { setAuthentication } from '../slices/AuthSlice'
const Logout = () => {
  const dispatch = useDispatch()
    const logout =()=>{
        // localStorage.removeItem('signup')
        localStorage.removeItem('login')
        dispatch(setAuthentication(false))
        alert("you are logged out")
    }
  return (
    <div>
      <button className='bg-red-600 text-xl text-amber-50 rounded p-2 ' onClick={logout}>Logout</button>
    </div>
  )
}

export default Logout
