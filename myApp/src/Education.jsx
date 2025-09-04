 import React from 'react'
 
 const Education = ({info}) => {
  let i=0
   return (
   <section id="Education" className="py-20 px-6 animate-slide-in-left">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-primary mb-6">{info.education[i++]}</h2>
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-xl font-semibold">{info.education[i++]}</h3>
      <p className="text-gray-700">{info.education[i++]}</p>
      <p className="text-gray-600">{info.education[i++]}</p>
      <p className="text-gray-600 font-bold">{info.education[i++]}</p>
    </div>
  </div>
</section>

   )
 }
 
 export default Education
 
