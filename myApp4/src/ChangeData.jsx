import React,{useState} from 'react'
import { useParams, useNavigate } from 'react-router-dom';
const ChangeData = ({blogData, setBlogData}) => {
  const { blogId } = useParams(); // blog1 or blog2
  const navigate = useNavigate();
    const blog = blogData[blogId];

     const [formData, setFormData] = useState({
    heading: blog.heading,
    image: blog.image,
    content: blog.content
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setBlogData(prev => ({
      ...prev,
      [blogId]: {
        ...formData
      }
    }));
    navigate(`/${blogId}`); // go back to blog1 or blog2
  };
  
  return (
    <div>
    <form onSubmit={handleSubmit} className='flex flex-col space-y-1 p-30 '>
        <label htmlFor="image">Enter Image Url :</label>
        <input   className='border' id='image' type="text" value={formData.image} onChange={handleChange}  />

        <label htmlFor="title">Enter Title :</label>
        <input   className='border' type="text" id='title' value={formData.heading} onChange={handleChange} />
         
         <label htmlFor="content">Enter content :</label>
        <textarea   className='border' id="content" value={formData.content} onChange={handleChange}></textarea>

        <button className='bg-slate-600  h-7 '>Change Submit</button>

    </form>
    </div>
  )
}

export default ChangeData
