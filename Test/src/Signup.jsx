import React, { useState } from 'react'

const Signup = ({setSignup}) => {
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [erorr,setError] = useState('') 
    const handleSubmit = (e)=>{
        e.preventDefault()
        if(!name && !email && !password){
          setError("all input fields are empty")
          return
        }
        if(!name){
          setError("Name is empty")
          return
        }
        if(!email){
          setError("email is empty")
          return
        }
        if(!password){
          setError("password is empty")
          return
        }
        alert("Signup Success Ful")
        const data ={
            name,email,password
        }
        setSignup(data)
    }
  return (
    <div>
       <div>
        <h1>Signup Form</h1>
      <form onSubmit={handleSubmit}>
        {erorr && <p>{erorr}</p> }
        <label htmlFor="username">Enter username</label>
        <input placeholder='username' value={name} onChange={(e)=>setName(e.target.value)} type="text" />

        <label htmlFor="email">Enter Email</label>
        <input placeholder='Enter your Email' type="email" value={email}  onChange={(e)=>setEmail(e.target.value)}/>

        <label htmlFor="password">Enter Password</label>
        <input placeholder='Password'  type="password" value={password}  onChange={(e)=>setPassword(e.target.value)}/>

        <button>signup</button>
      </form>
    </div>
    </div>
  )
}

export default Signup
