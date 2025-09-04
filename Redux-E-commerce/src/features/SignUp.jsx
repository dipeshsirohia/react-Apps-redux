import React ,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
const SignUp = () => {
  const Navigate = useNavigate()
   const [form,setForm] = useState({
          username:'',
          password:'',
          email:'',
      })
   const [error,setError]=useState({})
   const allError = {}   
  
      const handleSubmit = (e) =>{
        e.preventDefault()
        if(!form.email) allError.email="Email is required"
        if(!form.password) allError.password = "Password is required"
        if(!form.username) allError.username = "Username is required"
        
        if(Object.keys(allError).length>0){
          setError(allError)
        }else{
          localStorage.setItem('signup',JSON.stringify(form))
          alert("Signup  SuccessFull")
          Navigate('/login')
         setForm(
          {
          username:'',
          password:'',
          email:'',
         }
         )
          setError({})
        }
      }
    return (
      <div className='flex flex-col mt-10 justify-center items-center space-y-10 '>
          <h1 className='text-4xl'>Signup Form</h1>
      <div className='bg-sky-100 h-80 w-60 flex flex-col border-4 p-2'>
        <form onSubmit={handleSubmit} className='flex flex-col justify-center '>
         <label >Enter Email : </label>
          <input className='border-2' value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} type="email" />
          { error.email && <p className='text-red-500'>{error.email}</p>}

          <label >Enter Username : </label>
          <input className='border-2' value={form.username} onChange={(e)=>setForm({...form,username:e.target.value})} type="text"  />
          { error.username && <p className='text-red-500'>{error.username}</p>}

          
          <label >Enter Password : </label>
          <input className='border-2' value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} type="Password" />
          { error.password && <p className='text-red-500'>{error.password}</p>}

           
           <button className='bg-green-500 font-bold text-amber-50 mt-10'>Sign up</button>
        </form>
        </div>
      </div>
    )
}

export default SignUp
