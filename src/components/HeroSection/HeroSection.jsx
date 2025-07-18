// HeroSection.jsx
import React from "react";
import './HeroSection.css';
import Loading from '../Loading.jsx'; // Adjust the import path
import HeroImage from '../../assets/Ayushi_Singh.jpeg';
import arrowDownImg from '../../assets/DoubleArrowDown2.jpeg'

function HeroSection() { 
    
    return (
        <>
        <div className="catch-container">
            <div className="marquee-container">
                    <pre>  AYUSHI SINGH   </pre>
                    <pre>  AYUSHI SINGH  </pre>
                    <pre>  AYUSHI SINGH  </pre>
                    <pre>  AYUSHI SINGH  </pre>
            </div>
            <h2 className="catchline left-catchline ">Hi there! AYUSHI SINGH , your friendly neighborhood developer.</h2>
            <div className="image-container">
                <img draggable='false' src={HeroImage} alt="Ayushi singh" className="hero-image" />
            </div>
            <h2 className="catchline right-catchline ">I am a developer who codes, designs, and occasionally pretends to know what I'm doing.</h2>
        </div>
        <span className="scrollText">
            <p>Scroll down</p><img className="arrowdown" src={arrowDownImg}></img>
        </span>
        </>
    );
}

export default HeroSection;