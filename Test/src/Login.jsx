import React, { useState } from 'react'


const Login = ({info}) => {
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')

const handleSubmit=()=>{
    if(info.name === name && info.password === password && info.email === email){
       alert("Login Success Ful")
    }
    else{
        if(info.name !== name && info.password !== password && info.email !== email){
            alert("All credentials are Wrong")
        }
        else if(info.name !== name && info.password !== password){
            alert("username and Password are wrong")
        }
        else if(info.name !== name && info.email !== email){
            alert("username and Email are wrong")
        }
        else if(info.password !== password && info.email !== email){
            alert("Password and Email are wrong")
        }
        else if(info.password !== password && info.email !== email){
            alert("Password and Email are wrong")
        }
        else if(info.name !== name){
            alert("username is wrong")
        }
        else if(info.password!==password){
            alert("password is wrong")
        }
        else{
            alert("Email is wrong")
        }

    }
}    
  return (
    <div>
        <h1>Login Form</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Enter username</label>
        <input placeholder='username' value={name} onChange={(e)=>setName(e.target.value)} type="text" />

        <label htmlFor="email">Enter Email</label>
        <input placeholder='Enter your Email' type="email" value={email}  onChange={(e)=>setEmail(e.target.value)}/>

        <label htmlFor="password">Enter Password</label>
        <input placeholder='Password'  type="password" value={password}  onChange={(e)=>setPassword(e.target.value)}/>

        <button>Login</button>
      </form>
    </div>
  )
}

export default Login
