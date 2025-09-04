import React ,{useState,useEffect} from 'react'

const useFormat = () => {
    let formatType=JSON.parse(localStorage.getItem('format'))
    const [format,setFormat] = useState('')
    useEffect(()=>{
         if(formatType===null){
         setFormat(true) 
      }else{
        setFormat(formatType)
      }
    },[])
    

      const ChangeFormat=()=>{
        console.log("I am clicked")
        setFormat(!format)
        localStorage.setItem('format',!format)
      }
    
  return {format,ChangeFormat}
}

export default useFormat
