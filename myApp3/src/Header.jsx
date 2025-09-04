import React from 'react'
import Blog from './Blog'
const Header = ({setBgColor}) => {
  return (
    <div className='bg-slate-600 h-15 flex flex-col justify-center '>
      <ul className='flex w-full h-5 justify-center item-center space-x-15'>
        <li className='cursor-pointer' onClick={() => setBgColor('white')} >White</li>
        <li className='cursor-pointer' onClick={() => setBgColor('lightgreen')}>Green</li>
        <li className='cursor-pointer' onClick={() => setBgColor('yellow')}>Yellow</li>
        <li className='cursor-pointer' onClick={() => setBgColor('lightblue')}>blue</li>
        <li className='cursor-pointer' onClick={() => setBgColor('red')}>red</li>
      </ul>
    </div>
  )
}

export default Header
