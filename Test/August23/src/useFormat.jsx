import React, { useState ,useEffect} from 'react'

const useFormat = () => {
    const [format,setFormat]= useState(true)
    let abc;
       useEffect(()=>{
         localStorage.setItem('format',format)
    },[format])
    useEffect(()=>{
       abc =  localStorage.getItem('format')
    },[])
 

   
    
    const card=()=>{
        setFormat(true)
        
    }
    const table=()=>{
      setFormat(false)
      
    }
  return {format,card,table}
}

export default useFormat
