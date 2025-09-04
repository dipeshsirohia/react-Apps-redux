import React, { useState,useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
const Details = ({details,setDetails}) => {
   
    const {id} = useParams()
    console.log(id)
    const fetchData=async()=>{
     let res = await axios.get(`https://dummyjson.com/recipes/${id}`)
     console.log(res.data)
     setDetails(res.data) 
    }

    useEffect(()=>{
        fetchData()
    },[])
    
  return (
    <div>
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
          {details?.tags?.map((tag, index) => (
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
    </div>
  )
}

export default Details
