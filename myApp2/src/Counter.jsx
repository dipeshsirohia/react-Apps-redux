import React ,{useState} from 'react'

const Counter = () => {
    const [data,setData]=useState(10)
    
    const increment = ()=>{
        setData(data+1)
    }
   
    const decrement = ()=>{
         if(data>1){
        setData(data-1)
         }
         else{
            alert("Not Allowed")
         }
    }

    const Add = ()=>{
         
        setData(data-2)
        if(data<=0){
            alert("Parotosh Nahi ho sakta bhai")
             setData(1)
        }
         
         
    }

    const Subtract = ()=>{
     setData(data-5);
         if(data<=0){
        setData(1)
         alert("Not Allowed")
         }
    }


    const division = ()=>{
     setData(data/5)
         if(data<=0){
        setData(1)
            alert("Not Allowed")
         }
    }

    const multiply = ()=>{
     setData(data*2)
         if(data<=0){
        setData(1)
       alert("Not Allowed")
         }
    }
  return (
    <div>
      <p>{data}</p>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={Add}>Add</button>
      <button onClick={Subtract}>Subtract</button>
      <button onClick={division}>division</button>
      <button onClick={multiply}>multiply</button>

    </div>
  )
}

export default Counter
