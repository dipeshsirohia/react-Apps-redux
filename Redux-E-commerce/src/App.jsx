import { useState } from 'react'
import Home from './features/Home'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import CartPage from './features/CartPage'
import NavBar from './features/NavBar'
import Login from './features/Login'
import SignUp from './features/SignUp'
import ProductDetail from './features/ProductDetail'
import ProtectedRoute from './features/ProtectedRoute'


function App() {
const [show,setShow] = useState(false)

  return (
    <>
       
       <BrowserRouter>
       <NavBar />
       <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/cartpage' element={
        <ProtectedRoute><CartPage/></ProtectedRoute>
        }
        />
      <Route path='/login' element={<Login setShow={setShow}/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/productdetail/:id' element={<ProductDetail/>}/>
      

       </Routes>
       </BrowserRouter>
    </>
  )
}

export default App
