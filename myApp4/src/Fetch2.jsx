import React from 'react'
import axios from 'axios'
const Fetch2 = () => {
    console.log('123')
    console.log('124')
    console.log('125')
    console.log('126')
    const fetchData = async()=>{
      let data =  await axios.get('https://fakestoreapi.com/products')
      console.log(data.data)
      
    }
    fetchData()
    console.log('223')
    console.log('224')
    console.log('225')
    console.log('226')

  return (
    <div>
      
    </div>
  )
}

export default Fetch2
