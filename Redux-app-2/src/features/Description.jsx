import React from 'react'
import { useSelector } from 'react-redux'
import useTheme from './useTheme'
const Description = () => {
    const description = useSelector((state)=>state.api.products)
    const {isDark,ChangeTheme} = useTheme()
  return (
    <div style={isDark?{backgroundColor:'black', color:'white'}:{}}>
    <button onClick={()=>ChangeTheme()}>ChangeTheme</button><br />
    <h1 className='text-2xl'>Description :</h1>    
      {description.map((el)=>(
        <p>{el.description}</p>
      ))}
    </div>
  )
}

export default Description
