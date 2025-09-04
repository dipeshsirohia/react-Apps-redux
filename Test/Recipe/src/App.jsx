import { useState } from 'react'
import Recipe from './Recipe'
import Login from './Login'
import Logout from './Logout'
import Signup from './Signup'
import Details from './Details'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Cart from './Cart'
import ProtectedRoute from './ProtectedRoute'

function App() {
const [isLogin,setisLogin]=useState(false)
const [cart,setCart]=useState([])
const [products,setproducts] = useState([])
const [details,setDetails]=useState({})
const [query,setQuery] = useState('')
const [sort,setSort] = useState('')
 const [count,setCount]=useState(0)
  return (
    <>
     
      <BrowserRouter>
       
        <Routes>
          <Route path='/'  element={<Recipe isLogin={isLogin} setisLogin={setisLogin} setCart={setCart}  cart={cart} query={query} setQuery={setQuery} sort={sort} setSort={setSort} count={count} setCount={setCount}/>}/>
          <Route path='/login'  element={<Login setisLogin={setisLogin}/>}/>
          <Route path='/signup'  element={<Signup/>}/>
          <Route path='/details/:id' element={<Details details={details} setDetails={setDetails}/>}/>
          <Route path='/cart'   element={
          <ProtectedRoute login={isLogin}>
          <Cart cart={cart} products={products} setproducts={setproducts} />
          </ProtectedRoute>
  }/>
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
