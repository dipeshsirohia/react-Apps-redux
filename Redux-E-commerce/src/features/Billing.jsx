import React from 'react'
import { useSelector } from 'react-redux'
const Billing = () => {
    const Items = useSelector((state)=>state.api.products)
    const cartId = useSelector((state)=>state.cart.cartItems)
    const cartItems = Items.filter((el)=>cartId.includes(el.id)).map((el)=>el.price)
    console.log(">>>cartItems",cartItems)
    let totalBill = cartItems.reduce((acc,el)=>acc+el,0)
    console.log(totalBill)
  return (
    <div>
     <div className='p-2 bg-amber-400'>Total bill:{totalBill}</div> 
    </div>
  )
}

export default Billing
