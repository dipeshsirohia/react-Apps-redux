import React from 'react';
import { Link } from 'react-router-dom';
const Main4 = () => {
  const style = {
    wrapper: {
      background: '#dfe9f3',
      padding: '40px',
      fontFamily: 'Segoe UI',
      textAlign: 'center',
    },
    header: {
      fontSize: '28px',
      color: '#283593',
    },
    info: {
      fontSize: '16px',
      color: '#555',
      marginTop: '10px',
    },
    button:{
      height:'20px',
      width:'80px',
      backgroundColor:'red',
    }
  };

  return (
    <div style={style.wrapper}>
      <h2 style={style.header}>Main Section 4</h2>
      <p style={style.info}>Light blue background for a soft professional touch.</p>
         <button style={style.button}> <Link to='/Main3'>Previous</Link>  </button>
      <button style={style.button}> <Link to='/Main5'>Next</Link>  </button>
    </div>
  );
};

export default Main4;
