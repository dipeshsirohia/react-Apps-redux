import React,{useState} from 'react'
import {  useNavigate } from 'react-router-dom'
const Signup = () => {
    const Navigate = useNavigate() 
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [mob,setMob]=useState('')
    const [password,setPassword]=useState('')
    
    const handleSubmit=(e)=>{
        e.preventDefault()
       console.log(name)
       console.log(email)
       console.log(mob)
       console.log(password)
      const Data = {
        name,email,mob,password
      }

      localStorage.setItem("signupData",JSON.stringify(Data))
      alert("Signup Successfull")
      Navigate('/')
    }
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
  <form
    onSubmit={handleSubmit}
    className="bg-white p-8 rounded-xl shadow-md w-80 flex flex-col"
  >
    <h1 className="text-center text-xl font-semibold mb-6">Signup Form</h1>

    <label className="mb-1 text-gray-700">Enter Name:</label>
    <input
      type="text"
      placeholder="Enter Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="p-2 mb-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
    />

    <label className="mb-1 text-gray-700">Enter Email:</label>
    <input
      type="email"
      placeholder="Enter Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="p-2 mb-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
    />

    <label className="mb-1 text-gray-700">Enter Phone No.:</label>
    <input
      type="number"
      placeholder="Enter Phone Number"
      value={mob}
      onChange={(e) => setMob(e.target.value)}
      className="p-2 mb-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
    />

    <label className="mb-1 text-gray-700">Enter Password:</label>
    <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="p-2 mb-5 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
    />

    <button
      type="submit"
      className="py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition duration-200"
    >
      Submit
    </button>
  </form>
</div>

  )
}

export default Signup
