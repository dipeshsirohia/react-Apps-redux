import React from 'react'

const Project = ({info}) => {
  let i=0
  return (
  <section id="Projects" className="py-20 px-6 animate-slide-in-left">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-primary mb-10">{info.project[i]}</h2>
    <div className="grid md:grid-cols-3 gap-8">
   { info.project.slice(1).map((el, idx, arr) => (
  idx % 2 === 0 ? (
    <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 mb-4">
      <h3 className="text-xl font-semibold mb-2">{el}</h3>
      <p>{arr[idx + 1]}</p>
    </div>
  ) : null
))}
    
      
    </div>
  </div>
</section>

  )
}

export default Project

