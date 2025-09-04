import React,{useState} from 'react'
import {useNavigate} from 'react-router-dom'
const About = () => {
    const Navigate = useNavigate()
     const change = ()=>{
        Navigate('/')
     }   
      
  return (
    <div>
        
      <h1 onClick={change}>this is About Page</h1>
    </div>
  )
}

export default About
