import React from 'react';
import {Link} from 'react-router-dom'
const Footer = () => {
  const style = {
    section: {
      backgroundColor: '#fceabb',
      padding: '50px 20px',
      textAlign: 'center',
      fontFamily: 'Verdana',
    },
    title: {
      fontSize: '32px',
      color: '#333',
    },
    text: {
      fontSize: '18px',
      color: '#666',
    },
    button:{
      height:'20px',
      width:'80px',
      backgroundColor:'red',
    }
  };

  return (
    <div style={style.section}>
      <h2 style={style.title}>Main Section 1</h2>
      <p style={style.text}>This section contains beautiful information styled in pastel yellow.</p>
         <button style={style.button}> <Link to='/Main1'>Previous</Link>  </button>
      <button style={style.button}> <Link to='/Main3'>Next</Link>  </button>
    </div>
  );
};

export default Footer;
