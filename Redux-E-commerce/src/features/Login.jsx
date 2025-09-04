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
    <div className='flex flex-col mt-10 justify-center items-center space-y-10 '>
        <h1 className='text-4xl'>Login Form</h1>
    <div className='bg-sky-100 h-80 w-60 flex flex-col border-4 p-2'>
      <form onSubmit={handleSubmit} className='flex flex-col justify-center '>
        <label >Enter Username : </label>
        <input className='border-2' value={form.username} onChange={(e)=>setForm({...form,username:e.target.value})} type="text"  />
       {error.username && <p className='text-red-500'>{error.username}</p>}

        <label >Enter Password : </label>
        <input className='border-2' value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} type="Password" />
        {error.password && <p className='text-red-500'>{error.password}</p>}

         <button className='bg-green-500 font-bold text-amber-50 mt-10'>Login</button>
      </form>
      </div>
       
    </div>
  )
}

export default Login
