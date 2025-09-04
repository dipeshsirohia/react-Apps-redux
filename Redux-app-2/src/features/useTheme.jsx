import React, { useState } from 'react'

const useTheme = () => {
    const [isDark,setDark] = useState(false)
   const ChangeTheme=()=>{
    setDark(!isDark)
   }
   return {isDark,ChangeTheme}
}

export default useTheme
