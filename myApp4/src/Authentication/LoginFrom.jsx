import React,{useState} from 'react'

const LoginFrom = ({formData}) => {
    const[form,setform] = useState({
        username:"",email:"",password:""
    })

    const handleChange = (e)=>{
     setform({...form,[e.target.name]:e.target.value})
    }

    const handleSubmit =()=>{
        if(formData.username === form.username && formData.email === form.email && formData.password === form.password ){
            alert("Login success ful")
        }
        else{
            alert("credentials are wrong")
        }
    }
  return (
    <div>
      <div className="max-w-md mx-auto mt-10 p-6 border shadow-md rounded-xl bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block mb-1 font-medium">Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Login
        </button>
      </form>
    </div>
    </div>
  )
}

export default LoginFrom
