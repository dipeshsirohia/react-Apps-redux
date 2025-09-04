import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { signup } from '../Slices/AuthSlice'
const Signup = () => {
    const dispatch = useDispatch() 
    const [form,setForm]=useState({
        name:'',
        phone:'',
        email:'',
    })
    const handleSubmit =(e)=>{
        e.preventDefault()
        console.log(form.name)
        console.log(form.phone)
        console.log(form.email)
        dispatch(signup(form))
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Enter Name :</label>
        <input type="text"  placeholder='Enter Name' value={form.name} onChange={(e)=>setForm({ ...form, name: e.target.value })}/>
        <label htmlFor="">Enter Email :</label>
        <input type="email"  placeholder='Enter Name' value={form.email} onChange={(e)=>setForm({ ...form, email: e.target.value })}/>
        <label htmlFor="">Phone No. :</label>
        <input type="Number"  placeholder='Enter mob no.' value={form.phone} onChange={(e)=>setForm({ ...form, phone: e.target.value })}/>
        <button>Submit Form</button>
      </form>
    </div>
  )
}

export default Signup
