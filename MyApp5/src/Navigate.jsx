import React from 'react'
import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
const Navigate = () => {
    const [toggle,setToggle] = useState(true)
   const Navigate = useNavigate()
    
   if(toggle){
    Navigate('/')
   }
   else{
    Navigate('/about')
   }

  return (
    <div>
      <button onClick={()=>setToggle(!toggle)}>click here</button>
    </div>
  )
}

export default Navigate
