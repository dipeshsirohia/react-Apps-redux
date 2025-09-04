import React from 'react'
import {Link} from 'react-router-dom'
const Home = () => {
  return (
    <div className='flex justify-around h-10 items-center bg-amber-400'>
      <Link to="/blog1">Blog 1</Link>
      <Link to="/blog2">Blog 2</Link>
      <Link to="/fetch">Fetching</Link>
      <Link to="/fetch1">Fetching1</Link>
      <Link to="/addItem">Add Item</Link>
    </div>
  )
}

export default Home
