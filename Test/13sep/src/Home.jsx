import React ,{useEffect} from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProduct } from './Slices/fakeSlice'
import { fetchUser } from './Slices/dummySlice'
const Home = () => {
    const dispatch = useDispatch()
   useEffect(()=>{
      dispatch(fetchProduct())
      dispatch(fetchUser())
   },[])
   
   const {product,loading,error} = useSelector((state)=>state.products)
   const {user,userloading,usererror} = useSelector((state)=>state.users)
   console.log(">>>>product",product)
   console.log(">>>>user",user)
   
   if(loading && userloading) return <p>loading ...</p>
   if(error && usererror) return <p>Error ...</p>
   
//    let newarr =[]
//    for(let i=0;i<Math.min(product.length,user.length);i++){
//      if(product[i].id == user[i].id){
//         let obj={...product[i],...user[i]}
//         newarr.push(obj)
//      }
//    }
//    console.log(newarr)
  return (
    <div>
      {/* {newarr.map((el)=>(
        <div>
             <p>{el.title}</p>
             <img style={{height:'100px'}} src={el.image} alt="" />
             <p>{el.description}</p>
             <p>{el.user.fullName}</p>
             <hr />
        </div>
       
        
      ))} */}

      {product.map((el)=>{
        let comment = user.find((us)=>us.id == el.id)
        
        return(
            <div>
                <p>{el.title}</p>
                 <p>{comment.user.fullName}</p>
            </div>
        )
      })}
    </div>
  )
}

export default Home
