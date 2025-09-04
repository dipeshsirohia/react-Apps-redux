import React from 'react'

const CategoryBar = ({}) => {
    let arr =[]
 recipe.forEach((item)=>{
   let temp= item.mealType
   arr.push(...temp)
 }) 

 let unique = [...new Set([...arr])]
  return (
    <div>
       <nav className='flex space-x-5 bg-blue-200'>
         <button onClick={()=>Navigate('/cart')}> cart page</button>
        {unique.map((item)=>(
            <p onClick={()=>setCategory(item)}>{item}</p>
        ))}
        </nav>
    </div>
  )
}

export default CategoryBar
