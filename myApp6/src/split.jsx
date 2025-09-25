import React,{useState} from 'react'

const split = () => {
 const [amount,setAmount] = useState(0)
 const [person,setPerson] = useState('')
 const [abc,setabc] = useState({a:0,b:0,c:0}) 
  let arr = ['a','b','c']                                 

const handleClick=()=>{
  
    //  setabc((prev)=>({a:prev.a+amount/3*2,b:prev.b-amount/3,c:prev.c-amount/3}))
    arr.forEach((el)=>{
      if(el == person){
        setabc((prev)=>({...prev,[el]:prev[el]+amount/3*2}))
      }
      else{
        setabc((prev)=>({...prev,[el]:prev[el]-amount/3}))
      }
      
    })
 console.log(abc)
    
} 

  return (
    <div>
      <label htmlFor="">Enter Amount</label>
      <input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} />
      A
       <input type='radio' name='person' value='a' onChange={(e)=>setPerson(e.target.value)}></input>
       B
       <input type='radio' name='person' value='b' onChange={(e)=>setPerson(e.target.value)}></input>
       C
       <input type='radio' name='person' value='c' onChange={(e)=>setPerson(e.target.value)}></input>
      <button onClick={handleClick}>Submit</button>
       
       <p>A : {abc.a.toFixed(2)}</p>
       <p>B : {abc.b.toFixed(2)}</p>
       <p>C : {abc.c.toFixed(2)}</p>
    </div>
  )
}

export default split
