import { useState } from 'react'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Home'
import Blog1 from './Blog1'
import Blog2 from './Blog2'
import ChangeData from './ChangeData'
import Todo from './Todo'
import DataManipultion from './DataManipultion'
import Signup2 from './Signup2'
import Fetch from './Fetch'
import Fetch1 from './Fetch1'
import AddItem from './AddItem'
import SignupForm from './Authentication/SignupForm'
import Category from './Category'
import Fetch2 from './Fetch2'
function App() {
  
  const BlogData = {
    blog1:{
      heading:"Shah Ruk Khan",
      image:"https://upload.wikimedia.org/wikipedia/commons/6/6e/Shah_Rukh_Khan_graces_the_launch_of_the_new_Santro.jpg",
      content:"Khan began his career with appearances in several television series in the late 1980s and made his Hindi film debut in 1992 with the musical romance Deewana. He was initially recognised for playing villainous roles in the films Baazigar (1993) and Darr (1993). Khan established himself by starring in a series of top-grossing romantic films, including Dilwale Dulhania Le Jayenge (1995), Dil To Pagal Hai (1997), Kuch Kuch Hota Hai (1998), Mohabbatein (2000), Kabhi Khushi Kabhie Gham... (2001), Kal Ho Naa Ho (2003), Veer-Zaara (2004) and Kabhi Alvida Naa Kehna (2006). He earned critical acclaim for his portrayal of an alcoholic in the period romantic drama Devdas (2002), a NASA scientist in the social drama Swades (2004), a hockey coach in the sports drama Chak De! India (2007), and a man with Asperger syndrome in the drama My Name Is Khan (2010). Further commercial successes came with the romances Om Shanti Om (2007) and Rab Ne Bana Di Jodi (2008), and with his expansion to comedies in Chennai Express (2013) and Happy New Year (2014). Following a brief setback and hiatus, Khan made a career comeback with the 2023 action thrillers Pathaan and Jawan, both of which rank among the highest-grossing Indian films.",
    },
     blog2:{
      heading:"Virat Kholi",
      image:"https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Virat_Kohli_during_the_India_vs_Aus_4th_Test_match_at_Narendra_Modi_Stadium_on_09_March_2023.jpg/500px-Virat_Kohli_during_the_India_vs_Aus_4th_Test_match_at_Narendra_Modi_Stadium_on_09_March_2023.jpg",
      content:" Kohli was born on 5 November 1988 in Delhi into a Punjabi Hindu family. His mother Saroj Kohli is as a housewife while his father Prem Nath Kohli worked as a criminal lawyer. He has an elder brother Vikas and an elder sister Bhawna.[4] His formative years were spent in Uttam Nagar. His early education was at Vishal Bharti Public School.[5] As per his family, Kohli exhibited an early affinity for cricket as a 3-year-old. He would pick up a bat and request his father bowl to him.[6] In 1998, the West Delhi Cricket Academy was created. In May, his father arranged for him to meet Rajkumar Sharma.[1] Upon the suggestion of their neighbours, Kohli's father considered enrolling his son in a professional cricket academy, as they believed his ability merited more than gully cricket.[7] He was unable to secure a place in the U-14 Delhi team, due to extraneous factors. His father reportedly received offers to relocate his son to influential clubs, which would ensure his selection, but he declined the proposals. Kohli found his way into the U-15 team.[1] He received training at the academy and participated in matches at the Sumeet Dogra Academy located at Vasundhara Enclave.[8] In pursuit of furthering his cricketing career, he transferred to Saviour Convent School during his ninth-grade education.[7] On 18 December 2006, his father died due to a cerebral attack.[7][5] As per his mother, Kohli's demeanour shifted noticeably after his father's death. He took on cricket with newfound seriousness, prioritizing playing time and dedicating himself fully to the sport.[7] Kohli's family resided in Meera Bagh, Paschim Vihar until the year 2015, after which they relocated to Gurgaon.[9]",
    }
  }
const [data,setData]=useState(BlogData)
  return (
    <>
     {/* <BrowserRouter>
     <Home/>
      <Routes>
        {/* <Route path="/blog1" element={<Blog1  data={data}  />} />
        <Route path="/blog2" element={<Blog2   data={data}/>} />
        <Route path="/changeData/:blogId" element={<ChangeData blogData={data} setBlogData={setData}/>}/> */}
        {/* <Route path='/fetch' element={<Fetch/>}/>
        <Route path='/fetch1' element={<Fetch1/>}/>
        <Route path='/addItem' element={<AddItem/>}/> */}

      {/* </Routes>
    </BrowserRouter> */} 
     
      {/* <Todo/> */}
      {/* <DataManipultion/> */}
      {/* <Signup2/> */}

      {/* <SignupForm/> */}
      {/* <Category/> */}
      <Fetch1/>
    </>
  )
}

export default App
