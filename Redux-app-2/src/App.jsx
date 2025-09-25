import { useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Addition from './features/Addition'
import Subtraction from './features/Subtraction'
import Multiplication from './features/Multiplication'
import Divide from './features/Divide'
import Signup from './features/Signup'
import Login from './features/Login'
import FetchApi from './features/FetchApi'
import Home from './features/Home'
import Description from './features/Description'
import Images from './features/Images'
import Navbar from './features/Navbar'
import Prices from './features/Prices'
import ProductPage from './features/ProductPage'
import UserPage from './features/UserPage'
function App() {
  

  return (
    <>
       {/* <BrowserRouter>
        <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/description' element={<Description/>}></Route>
         <Route path='/images' element = {<Images/>}></Route> 
         <Route path='/prices' element ={<Prices/>}></Route> 
       </Routes>
      </BrowserRouter>  */}
      {/* <ProductPage/> */}
     <UserPage/>
    </>
  )
}

export default App
