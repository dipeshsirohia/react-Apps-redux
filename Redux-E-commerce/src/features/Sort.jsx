import React from 'react'
import { useSelector ,useDispatch} from 'react-redux'
import { setSortType } from '../slices/sortSlice'
const Sort = () => {
    const sortType = useSelector((state)=>state.sort.sortType) 
    const dispatch = useDispatch()
  return (
    <div className='text-black flex flex-col '>
        <span className='text-amber-50'>sort by</span>
      <select className='text-sm'  value={sortType} onChange={(e)=>dispatch(setSortType(e.target.value))}>
        <option value="a-z">A-Z</option>
        <option value="z-a">Z-A</option>
        <option value="l-h">low-high</option>
        <option value="h-l">high-low</option>
      </select>
    </div>
  )
}

export default Sort
