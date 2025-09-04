const Header = ({info})=>{
  
    return(
    <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50 ">
  <div className="max-w-7xl mx-auto px-4 py-4 flex gap-y-4 sm:gap-y-0 flex-end items-center">
    <h1 className="text-2xl font-bold text-primary sm:text-start text-center w-full">{info.header[0]}</h1>
    <ul className="flex w-full mx-auto space-x-6 ">
   {
    info.header.slice(1).map((x)=>
    <>
    <li><a href={`#${x}`} className="hover:text-secondary md:block hidden transition">{x}</a></li>
    </>
      
    )
   }
   </ul>
  </div>
</nav>

    )
}

export default  Header