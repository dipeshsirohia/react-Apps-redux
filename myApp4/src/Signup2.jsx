import React, { useState } from 'react';

const Signup2 = () => {
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState({})
   

  const allError={}


  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
  if(!name) allError.name="Name is required"
  if(!email) allError.email="Email is required"
  if(!password) allError.password="Password is required"

  if(Object.keys(allError).length>0){
    setError(allError)
    return;
  }

  console.log(`${name} ${email} ${password}`)
   
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Enter username</label>
        <input
          placeholder="username"
          name="name"
          value={name}
          onChange={(e)=>(setName(e.target.value))}
          type="text"
        />
        {error.name && <p>{error.name}</p>}

        <label htmlFor="email">Enter Email</label>
        <input
          placeholder="Enter your Email"
          name="email"
          type="email"
          value={email}
          onChange={(e)=>(setEmail(e.target.value))}
        />
         {error.email && <p>{error.email}</p>}

        <label htmlFor="password">Enter Password</label>
        <input
          placeholder="Password"
          name="password"
          type="password"
          value={password}
          onChange={(e)=>(setPassword(e.target.value))}
        />
         {error.password && <p>{error.password}</p>}

        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup2;
