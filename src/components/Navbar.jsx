import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const PortfolioNavbar = () => {
  const navigate = useNavigate();

  return (
    <Navbar bg="transparent" variant="dark" expand="lg" className="pt-4 pb-3 sticky-top glass-panel" style={{ zIndex: 1000, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-3 text-white" style={{ letterSpacing: '1px' }}>
          AA<span style={{ color: 'var(--app-primary)' }}>.</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto text-uppercase align-items-center" style={{ fontSize: '0.9rem', letterSpacing: '1px' }}>
            <Nav.Link href="#projects" className="text-white px-3 fw-medium hover-underline">Projects</Nav.Link>
            <Nav.Link href="#contact" className="text-white px-3 fw-medium hover-underline">Contact</Nav.Link>
            <Button variant="outline-primary" className="ms-3 rounded-pill px-4" onClick={() => navigate('/admin')}>
              Login
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default PortfolioNavbar;
