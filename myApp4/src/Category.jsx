import React ,{useEffect,useState} from 'react'
import axios from 'axios'
const Category = () => {
    const [dumyData,setDumyData] = useState([])
    const [groupData,setGroupData] = useState({})
    const fetchData=async()=>{
      let result = await axios.get('https://dummyjson.com/products')
      console.log(result.data.products)
      setDumyData(result.data.products)
    }

    useEffect(()=>{
        fetchData()
        // groupDatabyCategory()
    },[])

    const groupDatabyCategory =()=>{
        let groupDatas={}
        dumyData.forEach((el)=>{
            if(!groupDatas[el.category]){
                groupDatas[el.category]=[]
            }
            // console.log(el.category)
            groupDatas[el.category].push(el);
            // console.log(el)
        })
      console.log(groupDatas)
      setGroupData(groupDatas)
    
      
    }
  return (
    <div>
      <button onClick={groupDatabyCategory}>click me</button>
      {Object.keys(groupData).map((el)=>(
        <div>
            <h1 className='text-5xl'>{el}</h1>
            {groupData[el].map((item)=>(<p>{item.title}</p>))}
        </div>
      ))}

      <h1 className='text-7xl'>Prices</h1>
      {Object.keys(groupData).map((el)=>(
        <div>
            <h1 className='text-5xl'>{el}</h1>
            {groupData[el].reduce((res,item)=>(res+item.price),0)}
        </div>
      ))}
    </div>
  )
}

export default Category
