import { useState } from 'react'
import Login from './Login'
import Signup from './Signup'
import LocationSelector from './Location'
import Location2 from './Location2'
import DumyData1 from './DumyData1'
import Location3 from './Location3'

function App() {
  const [signup, setSignup] = useState({})
   
  return (
    <>
       {/* <Signup setSignup={setSignup}/> */}
      
      {/* <LocationSelector/> */}

      {/* <Location2/> */}
      <DumyData1/>
      {/* <Location3/> */}
      
    </>
  )
}

export default App
