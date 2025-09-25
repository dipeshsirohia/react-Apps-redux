import { useEffect, useState } from 'react'
import axios from 'axios'
import Product from './Product'
function App() {
const[apiData,setApidata] = useState([])
  const fetchData =async()=>{
    const response = await axios.get('https://fakestoreapi.com/Products')   
    console.log(response.data)
    setApidata(response.data)
  }
  
  useEffect(()=>{
    fetchData()
  },[])

  return (
    <>
      <Product apiData={apiData} setApidata={setApidata}/>
    </>
  )
}

export default App
