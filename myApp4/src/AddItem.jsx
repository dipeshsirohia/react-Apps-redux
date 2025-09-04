import React, {useState}from 'react'

const AddItem = ({data,setData}) => {
  const [form,setForm]=useState({
    title:'',
    price:'',
    image:'',
    description:''
  })

  const handleChange = (e) => {
    const {name, value} = e.target;
     
    setForm((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit=(e)=>{
    e.preventDefault()
    setData((prev)=>[...prev,form])
    setForm({
    title:'',
    price:'',
    image:'',
    description:''
  })
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
  <form
    onSubmit={handleSubmit}
    className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md space-y-6"
  >
    <h2 className="text-2xl font-bold text-gray-800 text-center">Add New Item</h2>

    <div>
      <label className="block text-gray-700 font-semibold mb-1">Enter Title</label>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <div>
      <label className="block text-gray-700 font-semibold mb-1">Enter Price</label>
      <input
        type="text"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <div>
      <label className="block text-gray-700 font-semibold mb-1">Enter Image URL</label>
      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <div>
      <label className="block text-gray-700 font-semibold mb-1">Enter Description</label>
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <button
      type="submit"
      className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300 font-semibold"
    >
      Add Item
    </button>
  </form>
</div>
  )
}

export default AddItem
