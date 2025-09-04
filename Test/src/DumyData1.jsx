import React ,{useEffect, useState} from 'react'
import axios from 'axios'

const DumyData1 = () => {
const [dumyData,setDumyData]=useState([])    
    const fetchData=async()=>{
    let result = await axios.get('https://dummyjson.com/products')
    // console.log(result.data)
    console.log(result.data.products)
    setDumyData(result.data.products)
}
useEffect(()=>{
        fetchData()
    },[])

let redata=dumyData.map((el)=>(
   el.reviews.map((item)=>{
       const newObj = {};
  for (const key in item) {
    newObj[`Product${key.charAt(0).toUpperCase() + key.slice(1)}`] = item[key];
  }
  return {
    ...el,
    reviews:newObj
  };
  })
))    

console.log(redata)
  return (
    <div>
  
       {dumyData.map((el)=>{
        return <div className='bg-amber-300 mb-3 w-120'> 
          
            <p>{el.id}</p>
            <p>{el.title}</p>
            <p>{el.description}</p>
            <p>{el.category}</p>
            <p>{el.price}</p>
            <p>{el.discountPercentage}</p>
            <p>{el.rating}</p>
            <p>{el.stock}</p>
            <p>{el.tags.beauty}</p>
            <p>{el.tags.mascara}</p>
            <p>{el.brand}</p>
            <p>{el.sku}</p>
            <p>{el.weight}</p>
            <p>{el.dimensions.width}</p>
            <p>{el.dimensions.height}</p>
            <p>{el.dimensions.depth}</p>
            
            <p>{el.warrantyInformation}</p>
            <p>{el.shippingInformation}</p>
            <p>{el.availabilityStatus}</p>
            <h1 className='text-3xl'>All reviews</h1>
            <p>{el.reviews.map((rev)=>{
                return <div>
                    <p>{rev.rating}</p>
                    <p>{rev.comment}</p>
                    <p>{rev.date}</p>
                    <p>{rev.reviewerName}</p>
                    <p>{rev.reviewerEmail}</p>
                </div>
            })}</p>
            <img className='h-10' src={el.images[0]} alt="" />
            <img src={el.thumbnail} alt="" />
            

        </div>
      })} 
    </div>
  )
}

export default DumyData1
