import React, { useState } from 'react'

const useToggle = (intialValue) => {
    const [tog,setTog] = useState(intialValue)
    const Toggle=()=>{
        setTog(!tog)
    }
  return {tog,Toggle}
}

export default useToggle
