import React,{useState} from 'react'

const Signup = () => {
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

    }
  return (
     <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f4f4f4',
      }}
    >
      <form onSubmit={handleSubmit}
        style={{
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          width: '300px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Signup Form</h1>

        <label>Enter Name:</label>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: '8px',
            marginBottom: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc',
          }}
        />

        <label>Enter Email:</label>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: '8px',
            marginBottom: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc',
          }}
        />

        <label>Enter Phone No.:</label>
        <input
          type="number"
          placeholder="Enter Phone Number"
          value={mob}
          onChange={(e) => setMob(e.target.value)}
          style={{
            padding: '8px',
            marginBottom: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc',
          }}
        />

        <label>Enter Password:</label>
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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
            backgroundColor: '#4CAF50',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
          
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Signup
