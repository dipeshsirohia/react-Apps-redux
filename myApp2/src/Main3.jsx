import React from 'react';
import { Link } from 'react-router-dom';
const Main3 = () => {
  const style = {
    container: {
      backgroundColor: '#fdf6f0',
      padding: '60px',
      fontFamily: 'Georgia',
      textAlign: 'center',
    },
    title: {
      color: '#c44536',
      fontSize: '34px',
    },
    desc: {
      color: '#222',
      fontSize: '18px',
      marginTop: '10px',
    },
    button:{
      height:'20px',
      width:'80px',
      backgroundColor:'red',
    }
  };

  return (
    <div style={style.container}>
      <h2 style={style.title}>Main Section 3</h2>
      <p style={style.desc}>Earthy theme to create warmth and elegance in design.</p>
         <button style={style.button}> <Link to='/Main2'>Previous</Link>  </button>
      <button style={style.button}> <Link to='/Main4'>Next</Link>  </button>
    </div>
  );
};

export default Main3;
