import React ,{useEffect} from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
const PostDetail = ({detail,setDetail}) => {
      const {id} = useParams()
    console.log(id)
    const fetchData=async()=>{
     let res = await axios.get(`https://dummyjson.com/posts/${id}`)
     console.log(res.data)
     setDetail(res.data)
      
    }

    useEffect(()=>{
        fetchData()
    },[])
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md p-6 mb-4 hover:shadow-xl transition-shadow duration-300">
  <p className="text-gray-500 text-sm">ID: {detail.id}</p>
  <p className="text-gray-500 text-sm">User ID: {detail.userId}</p>
  <h2 className="text-lg font-semibold text-gray-800 mt-2">{detail.title}</h2>
  <p className="text-gray-600 mt-2">{detail.body}</p>
</div>
  )
}

export default PostDetail
