import React, { useState } from 'react'
import Logout from './Logout';
const Login = () => {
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
      }
      else{
        alert("Wrong credentials")
      }
    }
  }

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f2f2f2',
      }}
    >
      <form 
      onSubmit={handleSubmit}
        style={{
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          width: '280px',
        }}
      >
        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Login Form</h1>

        <label>Enter Username:</label>
        <input
          type="text"
          placeholder="Enter Username"
          value={name}
          onChange={(e)=>{setName(e.target.value)}}
          style={{
            padding: '8px',
            marginBottom: '15px',
            borderRadius: '5px',
            border: '1px solid #ccc',
          }}
        />

        <label>Enter Password:</label>
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>{setPassword(e.target.value)}}
          style={{
            padding: '8px',
            marginBottom: '20px',
            borderRadius: '5px',
            border: '1px solid #ccc',
          }}
        />

        <button
          style={{
            padding: '10px',
            backgroundColor: '#007BFF',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Submit
        </button>
      </form>
      <Logout/>
    </div>
  )
}

export default Login
