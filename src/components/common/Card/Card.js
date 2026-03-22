// src/components/common/Card/Card.js
import React from 'react';


const Card = ({ 
  title, 
  image, 
  description, 
  titleBackground, 
  delay,
  children 
}) => {
  return (
    <div className="why-item-wrapper wow fadeInUp" data-wow-delay={delay}>
      <div 
        className="why-item" 
        style={{
          background: 'linear-gradient(180deg, #1e3c72 0%, #2a5298 100%)'
        }}
      >
        <div className="why-title">
          <h3 style={{ background: titleBackground }}>
            {title}
          </h3>
        </div>
        <img className="img-fluid" src={image} alt={title} />
        <div className="why-description">
          <p style={{ color: '#ffffff' }}>{description}</p>
        </div>
        {children}
      </div>
      <div className="bottom-circle"></div>
    </div>
  );
};

export default Card;