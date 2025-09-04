import React from 'react'

const Logout = () => {
    const logoutHandle = () =>{
        localStorage.clear()
    }
  return (
    <div>
      <button onClick={logoutHandle}>Logout</button>
    </div>
  )
}

export default Logout
