import React ,{useEffect, useState} from 'react'
import axios from 'axios'
import useFormat from './useFormat'
import { useNavigate } from 'react-router-dom'
const Home = ({posts,setPosts,show,setShow,modal,setModal}) => {
  const Navigate = useNavigate()
       const fetchdata =async()=>{
       let res = await axios.get('https://dummyjson.com/posts')
       console.log(res.data.posts)
       setPosts(res.data.posts)
    }

    useEffect(()=>{
        fetchdata()
    },[])

    const view =(item)=>{
        setModal(item)
       setShow(true)
       
    }
    const {format,card,table}=useFormat(true)
  return (
    <div>
      <button onClick={card} className='bg-yellow-700'>card Format</button>
      <button  onClick={table} className='bg-green-700'>table Format</button> 
       {show && <div className='bg-green-500 fixed left-70 top-50'>
        <button className='bg-white' onClick={()=>setShow(false)}>X</button>
            <p> id : {modal.id}</p>
            <p> userId: {modal.userId}</p>
            <p>views :{modal.views}</p>
            <p>tags: {modal.tags}</p>
        </div>}
    <div className='space-y-5 flex flex-wrap space-x-5 p-10' >
    { format && <span className='space-y-5 flex flex-wrap space-x-5 p-10'>
      {posts.map((item)=>(
        <div className='bg-red-400  w-50  space-y-5 flex flex-col items-center '>
            <p className='text-xl text-white'>{item.title}</p>
            <p>{item.body}</p>
            <button className='bg-green-800' onClick={()=>view(item)}>View Detail</button>
            <button className='bg-yellow-700' onClick={()=>Navigate(`/postdetail/${item.id}`)}>Navigate Page</button>
        </div>
      ))}</span>}
      {!format && <table className='border-2'>
        <tr className='border-2'><th className='border-2'>Title</th> <th>Body</th></tr>
      {posts.map((item)=>(
        <tr className='border-2'><td className='border-2'>{item.title}</td> <td>{item.body}</td></tr>
      ))}
      </table>}
    </div>
    </div>
  )
}

export default Home
