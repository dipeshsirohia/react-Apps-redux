import React, {useEffect,useState} from 'react'
import axios from 'axios'
import ProtectedRoute from './ProtectedRoute'
import {useNavigate} from 'react-router-dom'
import NavBar from './NavBar'
import CategoryBar from './CategoryBar'
const Recipe = ({isLogin,setCart,cart,query,setQuery,sort,setSort,count,setCount}) => {
  const Navigate = useNavigate()
    const [recipe,setRecipe] = useState([]) 
    const [category,setCategory]=useState('')
    const [showBox,setShowBox] = useState(false)
    const [details,setDetails]=useState({})
    const addtocart =(id)=>{
      console.log(id)
        if(isLogin){
            setCount(count+1)
            setCart((prev)=>[...prev,id])
            console.log(cart)
        }
        else{
            // alert("Login first then add to cart")
            Navigate('/login')
        }
    }

    const fetchData = async()=>{
        const Data = await axios.get('https://dummyjson.com/recipes')
        console.log(Data.data.recipes)
        setRecipe(Data.data.recipes)
    }
    useEffect(()=>{
        fetchData()
},[])


 const showDetails = async(id) =>{
     console.log(id)
     let res = await axios.get(`https://dummyjson.com/recipes/${id}`)
     console.log(res.data)
     setDetails(res.data)
     setShowBox(true)
 }

  return (
    <div>

     { showBox &&  <div className='h-125 w-110  fixed mt-5 left-80'>
        <div onClick={()=>setShowBox(false)} className=' text-black cursor-pointer bg-red-300 rounded-full h-10 w-10 absolute text-bold flex justify-center items-center right-14'>X</div>
            <div className="max-w-sm bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image */}
      <img
        src={details.image}
        alt={details.name}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800">{details.name}</h2>
        <p className="text-sm text-gray-500 mt-1">
          {details.cuisine} • {details.difficulty}
        </p>

        {/* Time & Calories */}
        <div className="flex justify-between items-center mt-3 text-sm text-gray-700">
          <span>⏱ Prep: {details.prepTimeMinutes}m</span>
          <span>🔥 {details.caloriesPerServing} cal</span>
        </div>

        {/* Rating */}
        <div className="flex items-center mt-3">
          <span className="text-yellow-500">⭐ {details.rating}</span>
          <span className="ml-2 text-gray-500 text-sm">
            ({details.reviewCount} reviews)
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {details.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-indigo-100 text-indigo-600 text-xs px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Button */}
        <p>{details.ingredients}</p>
      </div>
    </div>
        </div>}
   
   <NavBar query={query} setQuery={setQuery} sort={sort} setSort={setSort} count={count}/>
        
     
        <div className="main flex flex-wrap  justify-around space-y-10">
      {recipe.filter((fd)=>fd.name.toLowerCase().includes(query.toLowerCase()) && (category?fd.mealType.includes(category):true)).sort((a,b)=>{
         if(sort=='rating'){
            return a.rating-b.rating
         }
         else if(sort == 'calorie') {
            return a.caloriesPerServing-b.caloriesPerServing
         }
         else{
            return 0
         }
      } ).map((item)=>(
         <div className='bg-violet-300 w-60 flex flex-col items-center p-1'>
            <p>{item.id}</p>
            <h2 className='text-2xl'>{item.name}</h2>
            <img className='h-30 ' src={item.image} alt="" />
            <b>Ingredients</b>
            {item.ingredients.map((el)=>(
                <p>{el}</p>
            ))}
            <b>Meal Type</b>
            {item.mealType.map((el)=>(
                <p>{el}</p>
            ))}
             <button className='bg-green-500 p-2 rounded' onClick={()=>addtocart(item.id)}>Add to cart</button>
             <button onClick={()=>showDetails(item.id)} className='bg-yellow-900'>View details</button>
             <button onClick={()=> Navigate(`/details/${item.id}`)}>Navigate to page</button>
             <hr />
         </div> 
        
      ))}
      </div> 
    </div>
  )
}

export default Recipe
