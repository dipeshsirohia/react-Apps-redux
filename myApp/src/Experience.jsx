import React from 'react'

const Experience = ({info}) => {
  let i=0
  return (
   <section id="Experience" className="py-20 bg-white px-6 animate-slide-in-right">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-primary mb-6">{info.experience[i++]}</h2>
    <p>{info.experience[i++]}</p>
    <p>{info.experience[i++]}</p>
  </div>
</section>

  )
}

export default Experience

