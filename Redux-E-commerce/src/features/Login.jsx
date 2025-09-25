import React,{useState} from 'react'
import Logout from './Logout'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setAuthentication } from '../slices/AuthSlice'
const Login = () => {
  const dispatch = useDispatch()
  const Navigate = useNavigate()
    const [form,setForm] = useState({
        username:'',
        password:'',
    })

    const [error,setError]=useState({})
       const allError = {} 

    const handleSubmit = (e) =>{
        e.preventDefault()
        
        if(!form.password) allError.password = "Password is required"
        if(!form.username) allError.username = "Username is required"
        
        if(Object.keys(allError).length>0){
          setError(allError)
        }else{
         try{
        let res =  JSON.parse(localStorage.getItem('signup'))
         if(res === null){
           alert("Signup first")
           
           Navigate('/signup')
         }
        else if(form.username === res.username && form.password === res.password){
          alert("Login SuccessFul")
          dispatch(setAuthentication(true))
          let data = {username:form.username,password:form.password}
          localStorage.setItem('login',JSON.stringify(data))
          Navigate('/')
          
        }
        else if(form.username !== res.username && form.password !== res.password){
          alert("All credentials are wrong")
        }
        else if(form.password !== res.password){
          alert("password wrong")
        }
        else{
          alert("username wrong")
        }
        setForm({
          username:'',
          password:''
        })
        setError({})
        }
        catch(err){
         console.log("Some Error occured")
        }}
        
    }
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-sky-400 to-blue-600">
  <div className="bg-white shadow-2xl rounded-2xl w-96 p-8 flex flex-col space-y-6">
    <h1 className="text-3xl font-bold text-center text-gray-700">Login Form</h1>
    
    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
      {/* Username */}
      <div>
        <label className="block text-sm font-semibold text-gray-600">Username</label>
        <input
          type="text"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Enter your username"
        />
        {error.username && <p className="text-red-500 text-sm">{error.username}</p>}
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-semibold text-gray-600">Password</label>
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Enter your password"
        />
        {error.password && <p className="text-red-500 text-sm">{error.password}</p>}
      </div>

      {/* Button */}
      <button
        type="submit"
        className="mt-6 w-full rounded-lg bg-blue-500 py-2 font-semibold text-white transition duration-200 hover:bg-blue-600 hover:shadow-md"
      >
        Login
      </button>
    </form>
  </div>
</div>

  )
}

export default Login
