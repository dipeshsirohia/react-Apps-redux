import React, {useState,useEffect} from 'react'

const Fetch1 = () => {
    const [toggle,setToggle]=useState(true)
    const [products,setProducts]=useState([])
    useEffect( ()=>{
       fetchData()
    },[toggle])
    const fetchData =()=>{
      fetch('https://fakestoreapi.com/products')
      .then(response=> response.json())
      .then(data=>console.log(data))
    }
  return (
    <div>
      <h1>This page will fetch data</h1>
       <button onClick={()=>{setToggle(!toggle)}}>toggle</button>
    </div>
  )
}

export default Fetch1
