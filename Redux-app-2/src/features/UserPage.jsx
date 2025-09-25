import React ,{useEffect}from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {fetchUser} from '../Slices/asyncThunkSlice2'
const UserPage = () => {
    const {users,loading,error} = useSelector((state)=>state.user)
    const dispatch = useDispatch()
    useEffect(()=>{
        dispatch(fetchUser())
    },[dispatch])
    console.log(users)
    if(loading) return <p>loading ...</p>
  if (users)  
  return (
    <div>
      data fetch success fully 
    </div>
  )
  if(error) return <p>Error ... {error}</p>
}

export default UserPage
