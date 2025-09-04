import React from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
const ProductDetail = () => {
    const {id} = useParams()
    const products = useSelector((state)=>state.api.products)
    const prdDetail = products.find((el) => (el.id == id))
    
  return (
    <div className='flex p-8 bg-amber-100'>
      
      <div >
        <img className='h-100'  src={prdDetail.image} alt="" />
      </div>
      <div className='p-9 '>
        <p className='text-3xl font-bold'>{prdDetail.title}</p>
        <p>{prdDetail.description}</p>
        <p>{prdDetail.category}</p>
        <p className='text-green-500'>Price : {prdDetail.price} ₹</p>
        <p> Rating : {prdDetail.rating.rate} ⭐</p>
        <p> Rated by : {prdDetail.rating.count} peoples</p>
      </div>
    </div>
  )
}

export default ProductDetail
