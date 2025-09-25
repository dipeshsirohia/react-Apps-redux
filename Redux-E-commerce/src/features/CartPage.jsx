import React from 'react'
import { useSelector } from 'react-redux'
import Billing from './Billing'



const CartPage = () => {
 const products = useSelector((state)=>state.api.products)
 const cartItems = useSelector((state)=>state.cart.cartItems) 
  
  return (
    <>
    <h1 className='bg-amber-600 text-4xl text-amber-50 flex justify-center h-20 items-center'>Cart Page</h1>
    <div className='flex flex-wrap space-x-5 space-y-5  justify-center '>
        
      {products.filter((item)=>(cartItems.includes(item.id))).map((prd)=>(
          <div key={prd.id} className='bg-slate-100  flex flex-col w-70 space-y-5  items-center p-5'>
        <img className='h-50' src={prd.image} alt="" />
        <p className='font-bold text-xl'>{prd.title}</p>
        <p className='text-pink-950 font-medium'> {prd.description.substring(0,200)}</p>
        <p className='font-bold text-green-400'>Price : {prd.price}</p>
      </div>
      ))}
    </div>
     <Billing/>
    </>
  )
  
}

export default CartPage
