import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  const year = new Date().getFullYear();
  
  return (
    <footer className="py-5 bg-dark border-top border-white-10">
      <Container className="text-center">
        <div className="mb-4">
          <h4 className="text-white fw-bold mb-0">Abdelhamid <span className="gradient-text">Portfolio</span></h4>
        </div>
        
        <p className="text-secondary small mb-3">
          Designed and built with passion using the MERN stack.
        </p>
        
        <div className="text-muted small">
          &copy; {year} All rights reserved. 
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
