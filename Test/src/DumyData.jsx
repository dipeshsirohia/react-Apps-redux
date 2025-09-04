import React ,{useEffect, useState} from 'react'
import axios from 'axios'

const DumyData = () => {
const [dumyData,setDumyData]=useState([])    
    const fetchData=async()=>{
    let result = await axios.get('https://dummyjson.com/products')
    console.log(result.data)
    setDumyData(result.data.products)
}

const renderValue = (value) => {
  if (typeof value === 'object' && !Array.isArray(value)) {
    
    return (
      <div style={{ paddingLeft: '1rem' }}>
        {Object.entries(value).map(([k, v]) => (
          <div key={k}>
            <strong>{k}:</strong> {renderValue(v)}
          </div>
        ))}
      </div>
    );
  } else if (Array.isArray(value)) {
    
    return (
      <ul>
        {value.map((v, i) => (
          <li key={i}>{typeof v === 'object' ? renderValue(v) : v.toString()}</li>
        ))}
      </ul>
    );
  } else {
    
    return <span>{value?.toString()}</span>;
  }
};

 useEffect(()=>{
        fetchData()
    },[])
  return (
    <div className='flex flex-wrap justify-around'>
      {Object.entries(dumyData).map(([key, value]) => (
  <div key={key}>
    <strong>{key}:</strong> {renderValue(value)}
  </div>
))}
      {/* {dumyData.map((el)=>{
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
      })} */}
    </div>
  )
}

export default DumyData
