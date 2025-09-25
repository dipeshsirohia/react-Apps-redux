import React,{useEffect,useState} from 'react'
import axios from 'axios'
const ApiShow = () => {
    const[fetch,setFetch] = useState([])
    const fetchData=async()=>{
        const data = await axios.get('https://fakestoreapi.com/Products')
        setFetch(data.data)
        console.log(data.data)
    }
    useEffect(()=>{
        fetchData()
    },[])
    let arr = []
    for(let i=0;i<fetch.length;i++){
         arr.push(<div>
            <p><b>"Title:"</b>,{fetch[i].title}</p>
            <img className='h-50' src={fetch[i].image}></img>
            <p><b>"Description:"</b>,{fetch[i].description}</p>
            <p><b>Price:</b>{fetch[i].price}</p>
            <hr />
          </div>)
        
         
}
    console.log(arr.length)
    console.log(">>>>>",arr)
  return (
    <div>
      {arr}
    </div>
  )
}

export default ApiShow
