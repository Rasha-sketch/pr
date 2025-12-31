import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/NavBar.css';
import logo from'../assets/logo.png';

const NavBar= () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="left-logo">
        <img src={logo} alt="Logo" className="nav-logo" />
        <h1>Student Portal</h1>
      </div>
      
     
      <div className={`nav-links ${open ? 'active' : ''}`}> 
    
         
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/features">Features</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
        <Link to="/course-register">Course Register</Link>
      </div>
      <div className="hamburger" onClick={() => setOpen(!open)}>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </nav>
  );
};

export default NavBar;
