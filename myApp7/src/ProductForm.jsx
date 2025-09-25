import React, { useState } from 'react'

const ProductForm = ({onAddproduct}) => {
    const [form,setForm]=useState({
        title:'',
        description:'',
        image:'',
    })
    const handleChange =(e)=>{
        
        const {name,value} = e.target
        setForm((prev)=>({...prev,[name]:value}))
    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(form)
        onAddproduct(form)
        setForm({
        title:'',
        description:'',
        image:'',
    })
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value={form.title} name='title' onChange={(e)=>handleChange(e)}  placeholder='enter title' />
        <input type="text" value={form.description} name='description' onChange={(e)=>handleChange(e)}  placeholder='enter description' />
        <input type="text" value={form.image} name='image' onChange={(e)=>handleChange(e)}   placeholder='enter image url'  />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default ProductForm
