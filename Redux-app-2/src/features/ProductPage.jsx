import React ,{useEffect} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { fetchProduct } from '../Slices/asyncThunkSlice'
const ProductPage = () => {
    const dispatch=useDispatch()
    const {users,loading,error} = useSelector((state)=>state.products)
    useEffect(()=>{
        dispatch(fetchProduct())
    },[dispatch])
    console.log(users)
    console.log(loading)
    console.log(error)
    if(loading) return<p>Loading ...</p>
    if(error) return <p>error : {error}</p>
    // if(users)
  return (
    <div>
      {users.map((el)=>
    <p>{el.title}</p>)}
    </div>
  )
}

export default ProductPage
