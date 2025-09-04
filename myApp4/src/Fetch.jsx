import React, { useEffect,useState } from 'react'
import axios from 'axios'
import AddItem from './AddItem'
const Fetch = () => {
    const [toggle,setToggle]=useState(true)
    const [products,setProducts]=useState([])
    const [loading,setLoading] = useState(true)
    useEffect( ()=>{
       fetchData()
       setLoading(false)
       
    },[toggle])
    const fetchData =async()=>{
      let data =  await axios.get('https://fakestoreapi.com/products')
      console.log(data.data)
      setProducts(data.data)
     
    }
    
  return (
    <div>
      {loading?<h1 className='mt-50  '><button className='h-20 w-30' type="button" class="bg-indigo-500 ..." disabled>
  <svg class="mr-3 size-5 animate-spin ..." viewBox="0 0 24 24">
    
  </svg>
  Processing…
</button></h1>:products.length>5?<p>Greater than 5</p>: <div><h1>This page will fetch data</h1>
       <button onClick={()=>{setToggle(!toggle)}}>toggle</button>
      
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
  {products.map((el, index) => {
    return (
      <div
        key={index}
        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-5 flex flex-col items-center text-center"
      >
        <img
          src={el.image}
          alt={el.title}
          className="w-32 h-32 object-contain mb-4"
        />
        <p className="text-lg font-semibold text-gray-800 mb-2">{el.title}</p>
        <p className="text-green-600 font-bold text-md mb-2">₹{el.price}</p>
        <p className="text-sm text-gray-600 line-clamp-3">{el.description}</p>
      </div>
    );
  }) }
</div>
   <AddItem data={products} setData={setProducts}/>
   </div>}
       

</div>
  )
}

export default Fetch
