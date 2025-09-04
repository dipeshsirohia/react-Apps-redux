import { useState } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Home'
import About from './About'
import Navigate from './Navigate'
import Loader from './Loader'
function App() {
  

  return (
    <>
    
    {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        
      </Routes>
    </BrowserRouter>   */}
    <Loader/>
    </>
  )
}

export default App
