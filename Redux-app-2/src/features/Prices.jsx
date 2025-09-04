import React from 'react'
import { useSelector } from 'react-redux'
const Prices = () => {
    const Price = useSelector((state)=>state.api.products)
  return (
    <div>
      {Price.map((el)=>(
        <p>{el.price}</p>
      ))}
    </div>
  )
}

export default Prices
