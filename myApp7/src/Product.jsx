import React from 'react'
import ProductForm from './ProductForm'

const Product = ({apiData,setApidata}) => {
    const addProduct=(form)=>{
      console.log(form)
      setApidata((prev)=>([...prev,{...form,id:apiData.length+1}]))
    } 

  return (
    <div>
        <ProductForm onAddproduct={addProduct}/>
      {apiData.map((el)=>(
        <div  >
          <p>{el.id}</p>
            <p>{el.title}</p>
            <img style={{height:"50px"}} src={el.image} alt="" />
            <p>{el.description}</p>
            <hr />
        </div>
      ))}
    </div>
  )
}

export default Product
