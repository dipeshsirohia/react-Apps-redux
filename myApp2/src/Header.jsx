import React from 'react'
import './Header.css'
import {Link} from 'react-router-dom'
const Header = () => {
  return (
    <div className='nav'>
     <Link to='/'>Home</Link> 
     <Link to='/Main1'>Main1</Link> 
     <Link to='/Main2'>Main2</Link> 
     <Link to='/Main3'>Main3</Link> 
     <Link to='/Main4'>Main4</Link> 
     <Link to='/Main5'>Main5</Link> 
     <Link to='/counter'>Counter</Link> 
     <Link to='/login'>Login</Link> 
     <Link to='/signup'>Signup</Link> 
      
    </div>
  )
}

export default Header
