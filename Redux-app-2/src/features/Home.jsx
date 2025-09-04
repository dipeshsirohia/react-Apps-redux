import React from 'react'
import { useSelector } from 'react-redux'
import FetchApi from './FetchApi'
import useFormat from './useFormat'
import useTheme from './useTheme'
const Products = () => {
    const Products = useSelector((state)=>state.api.products)
    const {format,Card,Table} = useFormat()
    const {isDark,ChangeTheme} = useTheme()
return (
    <div   style={isDark?{backgroundColor:'black', color:'white'}:{}}>
      <FetchApi/>
      <button onClick={()=>ChangeTheme()}>ChangeTheme</button><br />
     <button onClick={()=>Card()}>Table</button>
     <button onClick={()=>Table()}>Card</button>
      {format && <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
  {Products.map((el, index) => {
    return (
      <div
        key={index}
        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-5 flex flex-col items-center text-center"
      >
        <img
          src={el.image}
          alt={el.title}
          className="w-32 h-32 object-contain mb-4"
        />
        <p className="text-lg font-semibold text-gray-800 mb-2">{el.title}</p>
        <p className="text-green-600 font-bold text-md mb-2">₹{el.price}</p>
        <p className="text-sm text-gray-600 line-clamp-3">{el.description}</p>
      </div>
    );
  }) }
</div>}

{!format && <div>
  <table>
    <tr>
      <th>Image</th>
      <th>Title</th>
      <th>Price</th>
      <th>Description</th>
      
    </tr>
  {Products.map((el)=>(
    <tr>
      <td><img
          src={el.image}
          alt={el.title}
          className="w-8 h-8"
        /></td>
      <td>{el.title}</td>
      <td>{el.price}</td>
      <td>{el.description}</td>
    </tr>
  ))}
  </table>
  </div>}

    </div>
  )
}

export default Products
