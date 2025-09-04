import React from 'react'

const LeftNavBar = ({Data,setData}) => {
  return (
    <div className='bg-slate-400 w-45 h-screen flex justify-center  '>
      <ul className='flex flex-col  mt-6 h-full space-y-4 '>
       {Data.pages.map((el,idx)=>{
          return <li className='cursor-pointer' onClick={()=>{setData(Data.blogData[idx])}}>{el}</li> 
       })}
      </ul>
    </div>
  )
}

export default LeftNavBar
