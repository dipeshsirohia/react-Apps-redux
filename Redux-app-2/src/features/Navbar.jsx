import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div className='flex  bg-slate-500 space-x-6'>
         <Link to='/'>Home</Link>
         <Link to='/description'> Description</Link>
         <Link to='/images'>Images</Link>
         <Link to='/prices'> Prices</Link>
      </div>
    </div>
  )
}

export default Navbar
