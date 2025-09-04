import React,{ useState,useEffect } from 'react'
import { setApiData } from '../slices/fetchApiSlice'; 
import { useDispatch , useSelector } from "react-redux";
import axios from 'axios'
import ProductCards from './productCards';
import CategoryBar from './CategoryBar';
import { setAuthentication } from '../slices/AuthSlice';

const Home = () => {
  

const dispatch = useDispatch()
const fetchData= async()=>{
  let apiData = await axios.get('https://fakestoreapi.com/Products')
  console.log(apiData)
  dispatch(setApiData(apiData.data))
}

useEffect(()=>{
 let isLogin =  JSON.parse(localStorage.getItem('login'))
 if(isLogin){
  dispatch(setAuthentication(true))
 }else{
  dispatch(setAuthentication(false))
 }
    fetchData()
},[])
const products = useSelector((state)=>state.api.products) 


  return (
    <div>
     
      <CategoryBar/>
      
      <ProductCards/> 
    </div>
  )
}

export default Home
