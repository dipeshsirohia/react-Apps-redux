
import NotFound from './NotFound'
import Header from './Header'
import Footer from './Footer'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Education from './Education'
import Skills from './Skills'
import Project from './Project'
import Experience from './Experience'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
function App() {
// const obj={
//   name:"Rahul",
//   phone:"123456",
//   email:"dipeshsirohia@gmail.com",
//   address:"Alwar"
// } 

// const obj2 = "hello"

const data={
  header:["Dipesh Sirohia","About","Education","Skills","Projects","Experience","Contact"],
   home:["Hi, I'm Dipesh","Computer Science Student | Problem Solver | Web Developer"],
   about:["About Me",`Motivated Computer Science Graduate with a strong foundation in C++, Object-Oriented Programming,
      Data Structures, and Algorithms. Skilled in developing efficient and scalable solutions using HTML and CSS,
      and experienced with Git and GitHub for version control. Proficient in Visual Studio Code and comfortable
      working in both Linux and Windows environments. Passionate about problem solving and eager to contribute
      to a dynamic team while continuing to grow as a software engineer.`],
   education:["Education","Bachelor of Technology in Computer Science","Modern Institute of Technology and Research Centre, Alwar, India","2021 – 2025","CGPA:8.5"],
   skills:{
  texts: [
    "Skills",
    "C++",
    "HTML",
    "CSS",
    "Tailwind",
    "JavaScript",
    "React.js",
    "Express.js",
    "MongoDB",
    "SQL",
    "Git",
    "GitHub",
    "Linux",
    "Windows"
  ],
  images: [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVgHWDyjwN9qZsPChFzc5PRfOOOqbfgXqR3w&s",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg"
  ]
},
  project:["Projects",
  "Wanderlust",
  "Travel destination website with resort and rental house listings, pricing, and ratings.",
  "Advanced To-Do List",
  "Manage tasks with timing features to boost productivity and organization.",
  "Lottery Game",
  "Interactive lottery game using random number generation for exciting draws."],
  experience:[  "Experience",
  "MERN Intern"," at REGex Software Services, Jaipur",
  "Worked with senior developers to improve performance, practiced version control and project management."],
  contact:[ "Contact Me", "Email:","dipeshsirohia@gmail.com","Your Name","Your Email","Your Message","Send Message"]
}

  return (
    <>

    <BrowserRouter>
    <Header info={data}/>
    <Routes>
      <Route path='/' element={<Home info={data}/>}/>
      <Route path='/about' element={<About info={data}/>}/>
      <Route path='/contact' element={<Contact info={data}/>}/>
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
 {/* <Header info = {data}/>
 <Home info={data}/>
 <About info={data}/>
 
  <Education info={data}/>
  <Skills info={data}/>
  <Project info={data}/>
  <Experience info={data}/>
   <Contact info={data}/> */}
    </>
  )
}

export default App



 
