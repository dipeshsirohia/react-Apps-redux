import React , {useState,useEffect}from 'react'
import axios from 'axios'
const Cart = ({cart,products,setproducts}) => {
    console.log(cart)
    
    useEffect(()=>{
        fetchData()
    },[])
    const fetchData = async()=>{
      let res = await axios.get('https://dummyjson.com/recipes')
      console.log(res.data.recipes)
      setproducts(res.data.recipes)  
    }
  return (
    <div>
        {/* <button onClick={fetchData}>fetch data</button> */}
      <div className='flex flex-wrap ml-20 space-x-8 space-y-8'>
        {products.filter((item)=>(cart.includes(item.id))).map((details)=>(
            <div>
                 <div className="max-w-60 bg-slate-200 rounded-2xl shadow-md overflow-hidden hover:shadow-xl ">
      {/* Image */}
      <img
        src={details.image}
        alt={details.name}
        className="w-full h-40 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800">{details.name}</h2>
        <p className="text-sm text-gray-500 mt-1">
          {details.cuisine} • {details.difficulty}
        </p>

        {/* Time & Calories */}
        <div className="flex justify-between items-center mt-3 text-sm text-gray-700">
          <span>⏱ Prep: {details.prepTimeMinutes}m</span>
          <span>🔥 {details.caloriesPerServing} cal</span>
        </div>

        {/* Rating */}
        <div className="flex items-center mt-3">
          <span className="text-yellow-500">⭐ {details.rating}</span>
          <span className="ml-2 text-gray-500 text-sm">
            ({details.reviewCount} reviews)
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {details?.tags?.map((tag, index) => (
            <span
              key={index}
              className="bg-indigo-100 text-indigo-600 text-xs px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Button */}
        <p>{details.ingredients}</p>
        
      </div>
      </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Cart
