import React from 'react'

const About = ({info}) => {
  let i=0
  return (
    <section id="About" className="py-20 px-6 animate-slide-in-left">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-primary mb-6">{info.about[i++]}</h2>
    <p>{info.about[i++]}  </p>
  </div>
</section>

  )
}

export default About

