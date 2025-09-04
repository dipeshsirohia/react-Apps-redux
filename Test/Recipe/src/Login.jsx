import React, { useState } from 'react'
import Logout from './Logout';
import { useNavigate } from 'react-router-dom';
const Login = ({setisLogin}) => {
  const Navigate = useNavigate()
  const [name,setName] = useState('');
  const [password,setPassword]=useState('');

  const handleSubmit=(e)=>{
      e.preventDefault()
      let abc= JSON.parse(localStorage.getItem("signupData"))
      if(!abc){
        alert("Please signup first")
      }else{
      console.log(abc)

      if(name==abc.name && password==abc.password){
         alert("Login Successful")
         setisLogin(true)
         Navigate('/')
      }
      else{
        alert("Wrong credentials")
      }
    }
  }

  return (
   <div className="h-screen flex flex-col justify-center items-center bg-gray-100">
  <form
    onSubmit={handleSubmit}
    className="bg-white p-8 rounded-xl shadow-md flex flex-col w-72"
  >
    <h1 className="text-center text-xl font-semibold mb-6">Login Form</h1>

    <label className="mb-1 text-gray-700">Enter Username:</label>
    <input
      type="text"
      placeholder="Enter Username"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="p-2 mb-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />

    <label className="mb-1 text-gray-700">Enter Password:</label>
    <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="p-2 mb-6 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />

    <button
      type="submit"
      className="py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition duration-200"
    >
      Submit
    </button>

   
  </form>
 <button className='text-blue-500' onClick={()=>Navigate('/signup')}>New Register?</button>
  
</div>

  )
}

export default Login
