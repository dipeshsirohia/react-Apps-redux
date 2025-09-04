import React, { useState } from 'react'
import LoginFrom from './LoginFrom'
const SignupForm = () => {
    const [formData,setformData] = useState({
          username:'',email:'',phone:'',password:'',address:'',age:'',gender:''
    })

    const handleChange =(e)=>{
      
      setformData({...formData,[e.target.name]:e.target.value})

    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        alert("Signup Successful")
    }
  return (
    <>
<div className="max-w-md mx-auto mt-10 p-6 border shadow-md rounded-xl bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">User Registration</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block mb-1 font-medium">Username</label>
          <input type="text" name="username" value={formData.username} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>

        <div>
          <label className="block mb-1 font-medium">Phone</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>

        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>

        <div>
          <label className="block mb-1 font-medium">Address</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Age</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange} className="w-full border p-2 rounded">
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Submit
        </button>
      </form>
    </div>

    {/* login form */}

   <LoginFrom formData={formData}/>
    
    </>
  )
}

export default SignupForm
