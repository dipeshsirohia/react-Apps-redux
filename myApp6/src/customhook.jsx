import React from 'react'

const useTheme = ({setTextColor,setbgColor}) => {
   
    const DarkMode = ()=>{
       setTextColor('white')
       setbgColor('black')
    }
    const LightMode =()=>{
        setTextColor('black')
       setbgColor('white') 
    }
   
    return {DarkMode,LightMode}
}

export default useTheme;
