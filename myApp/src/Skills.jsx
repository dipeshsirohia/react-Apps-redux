 import React from 'react'
 
 const Skills = ({info}) => {
  let i=0
  let j=0
   return (
   <section id="Skills" className="py-20 bg-white px-6 animate-slide-in-right">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-primary mb-6">{info.skills.texts[i++]}</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-lg">
      {info.skills.texts.map((text, index) => (
  <div  className="flex flex-col items-center">
    <img src={info.skills.images[index]} className="h-10 mb-2" />
    <span>{text}</span>
  </div>
))}
    </div>
  </div>
</section>

   )
 }
 
 export default Skills
 
