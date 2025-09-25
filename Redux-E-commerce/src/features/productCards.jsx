import React ,{useEffect, useState} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {setToCart,removeCart} from '../slices/cartSlice'
import { useNavigate } from 'react-router-dom'
import useFormat from '../hooks/useFormat'
import useTheme from '../hooks/useTheme'
const productCards = () => {
    const isAuth = useSelector((state)=>state.auth.value)
    let products = useSelector((state)=>state.api.products)
    const category = useSelector((state)=>state.category.value)
    const query = useSelector((state)=>state.search.query)
    const sortType = useSelector((state)=>state.sort.sortType)
    const cartItems = useSelector((state)=>state.cart.cartItems)
    console.log(">>cart",cartItems)
    console.log(sortType) 
    const Navigate = useNavigate() 
    const {format,ChangeFormat} = useFormat()
    
    console.log("productCard>>>",format)
    const {theme,ChangeTheme} = useTheme()

    if(category){
       products=products.filter((el)=>el.category===category)
    }
    if(sortType){
       if(sortType=='l-h'){
        products=[...products].sort((a,b)=>a.price-b.price)
       }
       else if(sortType=='h-l'){
         products=[...products].sort((a,b)=>b.price-a.price)
       }
       else if(sortType == 'a-z'){
        products=[...products].sort((a,b)=> a.title.localeCompare(b.title))
       }
       else{
        products=[...products].sort((a,b)=> b.title.localeCompare(a.title))
       }
    }
   
    const dispatch = useDispatch()

    const AddToCart = (e,id) =>{
       e.stopPropagation();
        if(isAuth){
        
        dispatch(setToCart(id))
        alert("Item added to Cart")}
        else{
        
          alert("Please login !!")
          Navigate('/login')
        }
    }

    const removefromCart =(e,id)=>{
       e.stopPropagation()
       dispatch(removeCart(id))
       alert("Item removed")
    }
  return (
    <>
    <div className='flex p-2 bg-amber-400 justify-center space-x-10'>
    <button className='border-2 w-18  h-9' onClick={()=>ChangeFormat()}>{format?"Table":"Card"}</button>
     <div
      onClick={()=>ChangeTheme()}
      className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
        theme ? "bg-green-500" : "bg-gray-400"
      }`}
    >
      <div
        className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
          theme ? "translate-x-6" : ""
        }`}
      ></div>
    </div>
</div>
    {/* ================= */}
    {products.length>0?<div>
       {format && <div className='flex flex-wrap space-x-5 space-y-5  justify-center'>
        {products.filter((el)=>`${el.title} ${el.description} ${el.category}`.toLowerCase().includes(query.toLowerCase())).map((prd)=>(
        <div key={prd.id}   className={theme?'bg-slate-100 flex  flex-col w-70 space-y-5  items-center p-5':'bg-slate-800   flex flex-col w-70 space-y-5  items-center p-5'} onClick={()=>Navigate(`/productdetail/${prd.id}`)}>
        <img className='h-50' src={prd.image} alt="" />
        <p className={theme?'font-bold text-xl':'font-bold text-xl text-amber-100'}>{prd.title}</p>
        <p className={theme?'text-pink-950 font-medium':'text-pink-100 font-medium'}> {prd.description.substring(0,200)}</p>
        <p className='font-bold text-green-400'>Price : {prd.price}</p>
        {!cartItems.includes(prd.id)?<button className='bg-green-700 p-1.5 font-bold font-mono text-white' onClick={(e)=> AddToCart(e,prd.id)}>Add to Cart</button>:
        <button className='bg-red-700 p-1.5 font-bold font-mono text-white' onClick={(e)=> removefromCart(e,prd.id)}>remove from Cart</button>}
        </div>
        ))}
     
    </div>}
    {/* table format */}

    {!format && <div className="overflow-x-auto">
  <table className="table-auto w-full border-collapse border border-gray-300 text-center">
    <thead>
      <tr className="bg-gray-200">
        <th className="border border-gray-300 p-2">Image</th>
        <th className="border border-gray-300 p-2">Title</th>
        <th className="border border-gray-300 p-2">Description</th>
        <th className="border border-gray-300 p-2">Price</th>
        <th className="border border-gray-300 p-2">Action</th>
      </tr>
    </thead>
    <tbody>
      {  products
        .filter((el) =>
          `${el.title} ${el.description}`
            .toLowerCase()
            .includes(query.toLowerCase())
        )
        .map((prd) => (
          <tr
            key={prd.id}
            className="hover:bg-gray-100 cursor-pointer"
            onClick={() => Navigate(`/productdetail/${prd.id}`)}
          >
            <td className="border border-gray-300 p-2">
              <img src={prd.image} alt="" className="h-20 mx-auto" />
            </td>
            <td className="border border-gray-300 p-2 font-bold text-lg">
              {prd.title}
            </td>
            <td className="border border-gray-300 p-2 text-gray-700">
              {prd.description.substring(0, 100)}...
            </td>
            <td className="border border-gray-300 p-2 font-bold text-green-600">
              ₹{prd.price}
            </td>
            <td className="border border-gray-300 p-2">
              <button
                className="bg-green-700 px-3 py-1 text-white font-bold rounded"
                onClick={(e) => {
                  e.stopPropagation();
                  AddToCart(prd.id);
                }}
              >
                Add to Cart
              </button>
            </td>
          </tr>
        ))}
    </tbody>
  </table>
</div>}
      </div>:
      <div className=' flex items-center flex-col'><img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif" alt="loader" />
         <p className='text-5xl'>Loading...</p>
      </div>}
       
    </>
  )
}

export default productCards
