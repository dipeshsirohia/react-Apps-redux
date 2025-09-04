
import React, { useState } from 'react';
import LeftNavBar from './LeftNavBar'
import Blog from './Blog'
const MainPage = ({ bgColor,data,setData,Data}) => {
  
  return (
    
      <div className='flex flex-wrap'>
      <LeftNavBar setData={setData} Data={Data}/> 
      <Blog bgColor={bgColor} data={data}/>
     </div> 
    
  )
}

export default MainPage
