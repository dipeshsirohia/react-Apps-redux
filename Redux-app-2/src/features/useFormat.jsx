import React,{useState} from 'react'

const useFormat = () => {
const [format,setFormat]= useState(false)

const Table=()=>{
    setFormat(true)
}
const Card=()=>{
    setFormat(false)
}

return {format,Table,Card}

}

export default useFormat
