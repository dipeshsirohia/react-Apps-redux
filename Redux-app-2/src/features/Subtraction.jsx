import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {subtraction,subByAmount} from '../Slices/subSlice'

const Subtraction = () => {
    const val = useSelector((state)=>state.sub.value)
    const dispatch = useDispatch()
    const [data,setdata]=useState(0)
  return (
    <div>
        <h2>Subtraction</h2>
       <h1>value : {val} <button onClick={()=>dispatch(subtraction())}>subtraction</button></h1>
       
       <br />
       <input type="Number"  placeholder='Enter number' value={data} onChange={(e)=>setdata(e.target.value)}/>
       <br />
       <button onClick={()=>dispatch(subByAmount(data))}>Add Value by Amount</button>
       <hr />
    </div>
  )
}

export default Subtraction
