import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">Nishant Mishra</h1>

        <div className={"nav-links " + (isOpen ? "open" : "")}>
          <a href="#home" onClick={toggleMenu}>Home</a>
          <a href="#about" onClick={toggleMenu}>About</a>
          <a href="#skills" onClick={toggleMenu}>Skills</a>
          <a href="#projects" onClick={toggleMenu}>Projects</a>
          <a href="#contact" onClick={toggleMenu}>Contact</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={toggleMenu}>Resume</a>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          <span className={isOpen ? "bar rotate1" : "bar"}></span>
          <span className={isOpen ? "bar hide" : "bar"}></span>
          <span className={isOpen ? "bar rotate2" : "bar"}></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;