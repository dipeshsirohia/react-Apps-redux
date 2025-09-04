import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {setCategory} from '../slices/categorySlice'
const CategoryBar = () => {
    const apiData = useSelector((state)=>state.api.products)
    const categories = [...new Set (apiData.map((item)=>item.category))]
    const dispatch = useDispatch()
  return (
    <div>
      <div className='flex space-x-6 p-1 bg-amber-500 '>
        <p className='cursor-pointer' onClick={()=>dispatch(setCategory(''))}>All</p>
        {categories.map((el)=>(
            <p className='cursor-pointer' key={el} onClick={()=>dispatch(setCategory(el))}>{el}</p>
        ))}
      </div>
    </div>
  )
}

export default CategoryBar
