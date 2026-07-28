import React from 'react';

function Header() {
  return (
    <div className="header">
      <div className="nav-arrows">
        <button>&lt;</button>
        <button>&gt;</button>
      </div>
      
      

      <div className="auth-buttons" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <button style={{
          backgroundColor: 'transparent',
          color: '#b3b3b3',
          border: 'none',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontSize: '0.9rem'
        }}>
          Sign up
        </button>
        <button style={{
          backgroundColor: '#fff',
          color: '#000',
          border: 'none',
          padding: '10px 24px',
          borderRadius: '20px',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontSize: '0.9rem'
        }}>
          Log in
        </button>
      </div>
    </div>
  );
}

export default Header;