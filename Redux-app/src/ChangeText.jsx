import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { goodmorning,goodnight } from './changeTextSlice'
const ChangeText = () => {
const Text = useSelector((state)=>state.text.value)
const dispatch = useDispatch()
  return (
    <div>
      <p>{Text}</p>
      <button onClick={()=>dispatch(goodmorning())}>Goodmorning</button>
      <button onClick={()=>dispatch(goodnight())}>GoodNight</button>
    </div>
  )
}
export default ChangeText
