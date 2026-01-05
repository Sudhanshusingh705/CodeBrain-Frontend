// AuthSection.jsx
import React, { useState, useEffect } from 'react';
import Header from './Header';

const AuthSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
      
      <div style={{ 
        fontFamily: 'Roboto, sans-serif',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        backgroundColor: 'white',
        boxShadow: isScrolled ? '0 2px 10px rgba(0,0,0,0.1)' : 'none',
        transition: 'box-shadow 0.3s ease',
        padding: '0 env(safe-area-inset-right) 0 env(safe-area-inset-left)'
      }}>
        <Header />
      </div>
      
      <div style={{ 
        height: '60px',
        '@media (max-width: 768px)': {
          height: '50px'
        }
      }} />
    </>
  );
};

export default AuthSection;
