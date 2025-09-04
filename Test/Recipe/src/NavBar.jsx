import React from 'react'

const NavBar = ({query,setQuery,sort,setSort,count}) => {
  return (
    <div>
      <div className='bg-green-300 flex h-10 justify-around'>
        <div className='bg-yellow-300 '>
        <label htmlFor="">Serach item &nbsp; </label>    
        <input className='border-2 border-slate-400 rounded w-50' type="text" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder='seraching' />
        </div>
        <div className='bg-red-600 w-100 flex'>Cart item :{count} </div>
        <nav>
        
        sort by
        <select value={sort} onChange={(e)=>setSort(e.target.value)} name="" id="">
            <option value="rating">rating</option>
            <option value="calorie">calories</option>
            
        </select>
        </nav>  
        </div>
    </div>
  )
}

export default NavBar
