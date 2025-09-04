import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { multiplication,mulbyAmount } from '../Slices/mulSlice'

const Multiplication = () => {
    const [data,setdata] = useState(0)
    const dispatch = useDispatch()
    const val = useSelector((state)=>state.mul.value)
  return (
    <div>
       <h2>Multiplication</h2>
             <h1>value : {val} <button onClick={()=>dispatch(multiplication())}>multiplication</button></h1>
             
             <br />
             <input type="Number"  placeholder='Enter number' value={data} onChange={(e)=>setdata(e.target.value)}/>
             <br />
             <button onClick={()=>dispatch(mulbyAmount(data))}>mul Value by Amount</button>
             <hr />
    </div>
  )
}

export default Multiplication
