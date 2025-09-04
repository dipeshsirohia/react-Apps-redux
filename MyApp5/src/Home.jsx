import React ,{useState} from 'react'
import Navigate from './Navigate'
import {useNavigate} from 'react-router-dom'
const Home = () => {
   
    
   const Navigate = useNavigate()
        const change = ()=>{
           Navigate('/about')
        } 
  return (
    <div>
      <h1 onClick={change}>This is Home page</h1>
    </div>
  )
}

export default Home
