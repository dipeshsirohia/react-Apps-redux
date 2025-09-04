const Home = ({info})=>{
  let i=0
    return(
      <section className="h-screen  flex flex-col items-center justify-center text-center pt-24">
  <div className="animate-fade-in-up ">
    <h2 className="text-4xl md:text-6xl font-bold text-primary mb-4  animate-bounce">{info.home[i++]}</h2>
    <p className="text-lg md:text-xl mb-6">{info.home[i++]}</p>
    <a href="https://drive.google.com/file/d/1HAUS-qjigFH6cwvBGkN1lO6d4JTAhG_1/view?usp=drive_link" target="_blank" download className="bg-primary text-white px-6 py-3 rounded-full hover:bg-secondary transition">Download Resume</a>
  </div>
</section>

    )
}

export default  Home