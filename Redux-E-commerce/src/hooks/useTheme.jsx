import React,{useState,useEffect} from 'react'

const useTheme = () => {
   const [theme,setTheme] = useState('') 
   let Theme = JSON.parse(localStorage.getItem('theme'))

   useEffect(()=>{
      if(theme === null){
    setTheme(false)
   }else{
   setTheme(Theme)
   }
   },[])
   

   const ChangeTheme=()=>{
    setTheme(!theme)
    localStorage.setItem('theme',!theme)
   }

   
  return {theme,ChangeTheme}
}

export default useTheme
