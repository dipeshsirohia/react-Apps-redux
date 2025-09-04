import React from 'react'

const Blog = ({ bgColor,blog ,data}) => {
  return (
    <div className='p-8 w-240' style={{backgroundColor:bgColor}}>
      <h1 className='mb-10 text-center text-5xl'>{data.heading}</h1>
      <div className='flex space-x-10 mb-5 '>
        <img className='h-70' src={data.image} alt="" />
        <p> {data.description.des1} </p>
      </div>
      <p>{data.description.des2}</p>
    </div>
  )
}

export default Blog
