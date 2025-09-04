import React from 'react'
import axios from 'axios' 
import { useDispatch,useSelector } from 'react-redux'
import {fetchData} from '../Slices/fetchApiSlice'
const FetchApi = () => {
    const dispatch = useDispatch()
    const apiFetching=async()=>{
    const apiData =  await axios.get('https://fakestoreapi.com/Products')
   console.log(apiData.data)
   dispatch(fetchData(apiData.data))

    }
  const products = useSelector((state)=>state.api.products)
  return (
    <div>
      <h3>Fetch data:</h3>
       <button onClick={apiFetching}>Fetch data</button>
      </div>
  )
}

export default FetchApi
