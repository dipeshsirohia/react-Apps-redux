import React from 'react'
import useColor from './useColor'
import { use } from 'react'
const ColorPage = () => {
    const {color,textColor,changeColor,changetextColor}=useColor()
    let colors =['red','green','blue','yellow','violet','orange','indigo','pink','navy','brown']
  return (
    <div >
        <p>choose background Color:</p>
      <nav className='flex '>
         {colors.map((item)=>(
            <li onClick={()=>changeColor(item)} style={{backgroundColor:item}} className='list-none w-25 cursor-pointer '>{item.toUpperCase()}</li>
         ))}
      </nav>
      <p>choose Text Color:</p>
      <nav className='flex '>
         {colors.map((item)=>(
            <li onClick={()=>changetextColor(item)} style={{backgroundColor:item}} className='list-none w-25 cursor-pointer '>{item.toUpperCase()}</li>
         ))}
      </nav>   
      <p style={{backgroundColor:color,color:textColor} } className=' mt-5'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ullam possimus explicabo non suscipit quae aut adipisci, quisquam deleniti perferendis quis deserunt distinctio atque ipsum in tenetur impedit facere dolorum corrupti itaque. Eius odio cum omnis incidunt quaerat inventore consequatur voluptatem rerum. Ipsam nihil adipisci dolores reiciendis blanditiis nemo nam, excepturi deleniti ratione voluptates accusamus? Corporis veritatis voluptatum, quos veniam est error non? Incidunt, quam quasi aut temporibus nemo praesentium deserunt corporis placeat impedit laboriosam asperiores consectetur aliquid eius, eum ea iusto ducimus quibusdam facere neque vero qui. Praesentium quibusdam quaerat eum, eaque repellat autem totam labore ipsum amet, veritatis ex. Odit labore officia id quidem atque delectus aut a pariatur quod deleniti omnis magni neque officiis doloremque laudantium, fugiat consequuntur error perferendis repudiandae quo soluta temporibus provident! Recusandae facilis quam vitae maiores quo, animi harum cupiditate ratione minima voluptates sunt in provident magni laborum ipsam minus molestias hic neque nihil aut aspernatur enim. Ratione veritatis numquam ab fugiat rem esse sunt officia, hic minima quis labore accusamus optio similique blanditiis eum iste, nulla veniam laudantium. Reiciendis voluptates libero nihil id facilis repellat nulla quasi architecto exercitationem illo debitis unde sunt odit, consequuntur dolor, excepturi tenetur aliquam iusto, itaque nemo dicta. Explicabo possimus aspernatur dicta veniam, consequatur et nihil quo impedit illum sequi labore modi, sed ipsa, quas ipsum! Assumenda suscipit harum commodi et eius alias dolore omnis, doloremque qui architecto non exercitationem hic dolorem repellat consequuntur totam mollitia nostrum perferendis quidem beatae fugiat porro ex aut dolorum? Ut incidunt dolorem, repellat earum voluptate possimus porro quod delectus dignissimos illum excepturi vel, consectetur ipsam deleniti iure consequatur aliquid corporis, ad voluptatum omnis. Voluptas officia, deserunt illum harum nobis velit facere! Voluptatem consequuntur, culpa rem dicta ut nisi recusandae repellendus explicabo hic quae eum aut animi? Modi aperiam facere nesciunt eligendi ipsa!</p>
    </div>
  )
}

export default ColorPage
