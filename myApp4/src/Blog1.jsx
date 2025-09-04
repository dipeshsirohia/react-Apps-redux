import React from 'react'
import {Link} from 'react-router-dom'
import ChangeData from './ChangeData'
const Blog1 = ({data,setData}) => {
  return (
    <div className='flex flex-col items-center p-5 mt-10 space-y-7'>
        <img className='h-100 w-70' src ={data.blog1.image} alt="" />
      <h1 className='text-6xl'>{data.blog1.heading}</h1>
       <p className='pl-20 pr-20'>{data.blog1.content}</p>
     <Link to="/changeData/blog1">Change Blog </Link>
    </div>

  )
}

export default Blog1
