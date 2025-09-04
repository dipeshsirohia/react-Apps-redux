import React, { useState } from 'react'

const useColor = () => {
const [color,setColor] = useState('white')
const [textColor,setTextColor] = useState('black')
const changeColor=(bgColor)=>{
  setColor(bgColor)
}    
const changetextColor=(text)=>{
  setTextColor(text)
}  


  return {color,textColor,changeColor,changetextColor}
}

export default useColor
