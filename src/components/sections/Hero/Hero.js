// src/components/sections/Hero/Hero.js
import React from 'react';


const Hero = () => {
  return (
    <section className="slider-section slider_wrapper">
      <div className="swiffy-slider slider-nav-autoplay slider-nav-animation slider-item-first-visible slider-item-last-visible">
        <ul className="slider-container">
          <li className="slide-visible">
            <img 
              src="https://superbajipartner.com/wp-content/uploads/2025/02/1920x600.jpg" 
              style={{maxWidth: '100%', height: 'auto'}} 
              alt="Superbaji Affiliate" 
            />
          </li>
        </ul>
        <div className="slider-indicators slider-indicators-round">
          <button className="active"></button>
          <button></button>
          <button></button>
        </div>
      </div>
    </section>
  );
};

export default Hero;