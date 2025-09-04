import React from 'react';
import { Link } from 'react-router-dom';
const Main2 = () => {
  const style = {
    section: {
      backgroundColor: '#e3fdfd',
      padding: '50px 20px',
      fontFamily: 'Tahoma',
    },
    heading: {
      fontSize: '30px',
      color: '#2b6777',
      textAlign: 'center',
    },
    paragraph: {
      color: '#4e4e4e',
      textAlign: 'center',
      fontSize: '16px',
      marginTop: '10px',
    },
    button:{
       height:'20px',
      width:'80px',
      backgroundColor:'red',
      marginLeft:'auto',
    }
  };

  return (
    <div style={style.section}>
      <h2 style={style.heading}>Main Section 2</h2>
      <p style={style.paragraph}>Cool tones make the UI feel fresh and calming.</p>
      <button style={style.button}> <Link to='/Main1'>Previous</Link>  </button>
      <button style={style.button}> <Link to='/Main3'>Next</Link>  </button>
    </div>
  );
};

export default Main2;
