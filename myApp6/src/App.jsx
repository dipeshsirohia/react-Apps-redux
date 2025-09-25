import { useState } from 'react'
import useTheme from './customhook'
import Page from './page'
import useCounter from './useCount'
import useToggle from './useToggle'

import Split from './split'

function App() {
  const [textColor,setTextColor] = useState('')
  const [bgColor,setbgColor] = useState('')
  const { DarkMode, LightMode } = useTheme({ setTextColor, setbgColor });
  const {count,increment,decrement} = useCounter(90)
  const {tog,Toggle}=useToggle(true)
  return (
  
    <>
    {/* <Page 
        textColor={textColor} 
        bgColor={bgColor} 
        DarkMode={DarkMode} 
        LightMode={LightMode} 
      /> */}

<p style={{fontSize:'30px'}}>Count : {count}</p>
 <button onClick={increment}>+1</button>
 <button onClick={decrement}>-1</button>
  {tog &&  <p>hello </p>}
  <button onClick={Toggle}>toggle</button>
    <Split/>
    </>
   
  )
}

export default App
