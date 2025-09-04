import React ,{useState} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {division,divByAmount} from '../Slices/divSlice' 
const Divide = () => {
    const [data,setdata] = useState(0)
    const dispatch = useDispatch()
    const val = useSelector((state)=>state.div.value)
  return (
    <div>
      <h2>Division :</h2>
                   <h1>value : {val} <button onClick={()=>dispatch(division())}>division</button></h1>
                   
                   <br />
                   <input type="Number"  placeholder='Enter number' value={data} onChange={(e)=>setdata(e.target.value)}/>
                   <br />
                   <button onClick={()=>dispatch(divByAmount(data))}>div Value by Amount</button>
                   <hr />
    </div>
  )
}

export default Divide
