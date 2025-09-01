// src/WelcomeMessage.jsx
import React from 'react';

function WelcomeMessage() {
  const messageStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1e3a8a',
    backgroundColor: '#e0f2fe',
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div style={messageStyle}>
      Welcome to React Learning!
    </div>
  );
}

export default WelcomeMessage;
