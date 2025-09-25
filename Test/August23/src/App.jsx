import { useState ,useEffect } from 'react'
import Home from './Home'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import PostDetail from './PostDetail'
import useColor from './useColor'
import ColorPage from './ColorPage'
import ApiShow from './ApiShow'
function App() {
const [posts,setPosts] = useState([])
const [detail,setDetail] = useState({})
const [modal,setModal]=useState()
const [show,setShow]=useState()
    let isFormat={
  formatValue:true
}
  useEffect(()=>{
   localStorage.setItem('format',JSON.stringify(isFormat))
  },[])
  return (
    <>
      
      {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home posts={posts} setPosts={setPosts} modal={modal} setModal={setModal} show={show} setShow={setShow}/>} />
        <Route path='/postdetail/:id' element={<PostDetail detail={detail} setDetail={setDetail}/>} />
        <Route path='/colorpage' element={<ColorPage/>}/>
      </Routes>
    </BrowserRouter>   */}
    <ApiShow/>
    </>
  )
}

export default App
