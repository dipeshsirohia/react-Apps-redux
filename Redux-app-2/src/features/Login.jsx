import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
const Login = () => {
    const signupData = useSelector((state)=>state.auth.user)
    console.log(signupData)
    const dispatch = useDispatch()
    const [form,setForm]=useState({
        name:'',
        email:'',
    })
    const handleSubmit =(e)=>{
        e.preventDefault()
        console.log(form.name)
        console.log(form.email)
        if(form.name == signupData.name && form.email == signupData.email){
            alert("Signup SuccessFul")
        }else{
           alert("Wrong Credentials")
        }
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Enter Name :</label>
        <input type="text"  placeholder='Enter Name' value={form.name} onChange={(e)=>setForm({ ...form, name: e.target.value })}/>
        <label htmlFor="">Enter Email :</label>
        <input type="email"  placeholder='Enter Name' value={form.email} onChange={(e)=>setForm({ ...form, email: e.target.value })}/>
        
        <button>Submit Form</button>
      </form>
    </div>
  )
}

export default Login
