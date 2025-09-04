import { useState } from "react";

const data = {
  india: {
    states: {
      Maharashtra: ["Mumbai", "Pune", "Nagpur"],
      Karnataka: ["Bengaluru", "Mysuru", "Mangalore"],
      TamilNadu: ["Chennai", "Coimbatore", "Madurai"],
      Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
      Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
      WestBengal: ["Kolkata", "Siliguri", "Durgapur"],
      Punjab: ["Chandigarh", "Amritsar", "Ludhiana"],
      Haryana: ["Gurugram", "Faridabad", "Panipat"],
      Telangana: ["Hyderabad", "Warangal", "Nizamabad"],
      UttarPradesh: ["Lucknow", "Kanpur", "Agra"],
      Bihar: ["Patna", "Gaya", "Bhagalpur"],
      Odisha: ["Bhubaneswar", "Cuttack", "Rourkela"],
    },
  },
  usa: {
    states: {
      California: ["Los Angeles", "San Francisco", "San Diego"],
      NewYork: ["New York City", "Buffalo", "Rochester"],
    },
  },
  germany: {
    states: {
      Bavaria: ["Munich", "Nuremberg", "Augsburg"],
      Berlin: ["Berlin", "Potsdam", "Cottbus"],
    },
  },
};



import React from 'react'

const Location2 = () => {
const [country,setCountry]=useState('')
const [state,setState]=useState('')
const [district,setDistrict]=useState('')

const handleCountry = (e) => {
   setCountry(e.target.value)
   setState('')
   setDistrict('')
}

const handleState =(e)=>{
    setState(e.target.value)
    setDistrict('')
}

const handleDistrict =(e)=>{
    setDistrict(e.target.value)
}

let countries = Object.keys(data)
let States =   country ? Object.keys(data[country].states):[];
let Districts = country && state ?data[country].states[state]:[];

const handleSubmit = () =>{
    console.log(`${country}  ${state}  ${district}`)
}
  return (
    <div>
      <select value={country} onChange={handleCountry}>
        <option >country</option>
        {countries.map((el)=>{
            return <option  value={el}>{el}</option>
        })}
      </select>

      <select value={state} onChange={handleState}>
        <option >States</option>
        {States.map((el)=>{
            return <option value={el}>{el}</option>
        })}
      </select>

      <select value={district} onChange={handleDistrict}>
        <option >District</option>
        {Districts.map((el)=>{
            return <option value={el}>{el}</option>
        })}
      </select>
      
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Location2
