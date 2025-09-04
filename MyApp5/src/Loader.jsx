import React ,{useState} from 'react'

const Loader = () => {
    const [loader,setloader]=useState(true)
    const startloader =()=>{
         setloader(!loader)
    }
  return (
    <>
    {loader?<div className='bg-amber-400 w-20 h-20 animate-spin'></div>:<div>
       Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptate, eius, ducimus sint sed repudiandae aspernatur accusamus error voluptas repellendus deleniti aliquam temporibus reiciendis quibusdam corporis nulla minima dicta vitae aliquid fugit dolorem praesentium eum aperiam ipsa architecto. Ab accusantium molestias iure blanditiis saepe eius tenetur aliquid suscipit deleniti? Ad quae nobis libero similique doloribus, optio accusamus non rem voluptatum iste consectetur beatae ipsa ducimus itaque cupiditate harum sequi reprehenderit saepe debitis ipsam dolorem! Veniam magni cupiditate fugiat quae assumenda maiores repellat eligendi accusamus harum asperiores aliquid sit, quidem architecto ipsa, eos quod in itaque tempore obcaecati facere quos esse suscipit? 
        </div>}
    <button onClick={startloader}>start and stop</button>
    </>
  )
}

export default Loader
