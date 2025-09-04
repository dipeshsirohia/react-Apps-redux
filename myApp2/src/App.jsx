import { BrowserRouter,Routes,Route } from "react-router-dom"
import Header from "./Header"
import Home from "./Home"
import Footer from "./Footer"
import Main2 from './Main2'
import Main3 from "./Main3"
import Main4 from "./Main4"
import Main5 from "./Main5"
import NotFound from "./NotFound"
import Counter from "./Counter"
import Login from "./Login"
import Signup from "./Signup"
function App() {
  

  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      
      <Route path="/" element={<Home/>}/>
      <Route path="/Main1" element={<Footer/>}/>
      <Route path="/Main2" element={<Main2/>}/>
      <Route path="/Main3" element={<Main3/>}/>
      <Route path="/Main4" element={<Main4/>}/>
      <Route path="/Main5" element={<Main5/>}/>
      <Route path="/counter" element={<Counter/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>

      <Route path="*" element={<NotFound/>}/>
      
    </Routes>
      
    </BrowserRouter>
    </>
  )
}

export default App
