import React from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { setQuery } from '../slices/searchSlice'

const SearchBar = () => {
    const query = useSelector((state)=>state.search.query)  
    const dispatch = useDispatch() 
  return (
    <div>
      <input type="text"  className='border-1 rounded ' placeholder='Serach items' value={query}  onChange={(e)=>dispatch(setQuery(e.target.value))}/>
      <span>🔍</span>
    </div>
  )
}

export default SearchBar
