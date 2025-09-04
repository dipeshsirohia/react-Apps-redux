import React from 'react';

const NotFound = () => {
  const style = {
    container: {
      background: 'linear-gradient(135deg, #ff6a6a, #ffd6d6)',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: '#fff',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
    },
    code: {
      fontSize: '120px',
      fontWeight: 'bold',
      margin: '0',
    },
    message: {
      fontSize: '24px',
      marginTop: '10px',
    },
    suggestion: {
      fontSize: '18px',
      marginTop: '20px',
      color: '#ffe6e6',
    },
    button: {
      marginTop: '30px',
      padding: '12px 24px',
      backgroundColor: '#fff',
      color: '#ff4e4e',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      cursor: 'pointer',
      transition: '0.3s ease',
    },
  };

  return (
    <div style={style.container}>
      <h1 style={style.code}>404</h1>
      <p style={style.message}>Oops! Page not found.</p>
      <p style={style.suggestion}>The page you're looking for doesn't exist or has been moved.</p>
      <button
        style={style.button}
        onClick={() => window.location.href = '/'}
      >
        Go Home
      </button>
    </div>
  );
};

export default NotFound;
