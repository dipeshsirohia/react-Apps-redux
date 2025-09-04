import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {addition,addbyAmount} from '../Slices/addSlice'

const Addition = () => {
    const val = useSelector((state)=>state.add.value)
    const dispatch = useDispatch()
    const [data,setdata]=useState(0)
  return (
    <div>
        <h2>Addition</h2>
       <h1>value : {val} <button onClick={()=>dispatch(addition())}>Addition</button></h1>
       
       <br />
       <input type="Number"  placeholder='Enter number' value={data} onChange={(e)=>setdata(e.target.value)}/>
       <br />
       <button onClick={()=>dispatch(addbyAmount(data))}>Add Value by Amount</button>
       <hr />
    </div>
  )
}

export default Addition
