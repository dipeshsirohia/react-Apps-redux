import React, { useState } from 'react'

const Todo = () => {

    const [task,setTask] = useState([])
    const [data,setData] = useState('')
    const handleClick =(e)=>{
      e.preventDefault()
      setTask([...task,data])
      console.log(task)
      setData('')
    }

    const handleDelete = (idx)=>{
    setTask(()=>{return   task.filter((el,index)=>(index!==idx))
    })
      }
    
       

   return (
    <div className='flex flex-col items-center'>
        <h1 className='mt-2.5 text-6xl'>My Todo App</h1>
        <div className='flex mt-10 w-80  bg-amber-100 justify-between h-15'> <input value={data} onChange={(e)=>{setData(e.target.value)}} type="text" placeholder='Enter the Task' /> <button className='bg-green-600 p-2 rounded-xl ' onClick={handleClick}>Add Task</button> </div>
        
         {task.map((el,idx)=>{
             
            return <div key={idx} onClick={()=>colorChange(idx)}  className='flex bg-slate-100 w-80 justify-between mt-4' > <li key={idx} className='list-none'>{el}</li>  <button className='bg-red-600 p-2 rounded-xl' onClick={()=>handleDelete(idx)}>Delete</button></div>
         })}
         
    </div>
  )
}

export default Todo
