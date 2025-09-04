import React from 'react';
import { Link } from 'react-router-dom';
const Main5 = () => {
  const style = {
    layout: {
      background: '#f0f0f0',
      padding: '50px 30px',
      fontFamily: 'Helvetica',
      textAlign: 'center',
    },
    title: {
      fontSize: '30px',
      color: '#1a1a1a',
    },
    message: {
      fontSize: '18px',
      color: '#4d4d4d',
    },
    button:{
      height:'20px',
      width:'80px',
      backgroundColor:'red',
    }
  };

  return (
    <div style={style.layout}>
      <h2 style={style.title}>Main Section 5</h2>
      <p style={style.message}>Simple and minimalistic section with elegant shades of gray.</p>
         
      <button style={style.button}> <Link to='/Main4'>Previous</Link>  </button>
    </div>
  );
};

export default Main5;
