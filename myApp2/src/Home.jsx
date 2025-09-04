import React from 'react';
import { Link } from 'react-router-dom';
const Home = () => {
  const style = {
    container: {
      background: 'linear-gradient(to right, #6a11cb, #2575fc)',
      color: '#fff',
      padding: '60px 30px',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif',
    },
    heading: {
      fontSize: '40px',
      marginBottom: '10px',
    },
    subheading: {
      fontSize: '20px',
      opacity: 0.9,
    },
    button:{
      height:'20px',
      width:'80px',
      backgroundColor:'red',
    }
  };

  return (
    <div style={style.container}>
      <h1 style={style.heading}>Welcome to the Home Page</h1>
      <p style={style.subheading}>Explore the sections below to know more</p>
       <button style={style.button}> <Link to='/Main1'>Next</Link>  </button>
    </div>
  );
};

export default Home;
