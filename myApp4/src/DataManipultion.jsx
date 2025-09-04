import React, { useState } from 'react'

const DataManipultion = () => {
const [num,setNum]=useState(0)
const [str,setStr]=useState('')
const [arr,setArr]=useState([])
const [obj,setObj]=useState({})

const Change = () =>{
  setNum(prev=>
     prev+1
  )
  console.log(num)
}

const handleOnchange=(e)=>{
  let st = e.target.value
   setStr();
 }
const Change1 = () =>{
  
  console.log(str)
    
}

const Change2 = () =>{
  let dt = 5;
  setArr(()=>{
    let a=arr
    a.push(dt)
    return a
  })
  console.log(arr)
}
  return (
    <div>
      <input type="text"  value={str} onChange={handleOnchange}/>
      <button onClick={Change2}>click me</button>
    </div>
  )
}

export default DataManipultion
