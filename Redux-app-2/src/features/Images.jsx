import React from 'react'
import { useSelector } from 'react-redux'
const Images = () => {
const images = useSelector((state)=>state.api.products)
  return (
    <div>
      {images.map((el)=>(
        <div>
            <img src={el.image} alt='image'/> 
        </div>

      ))}
    </div>
  )
}

export default Images
