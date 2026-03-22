// components/GameNavIcon.js
import React, { useState } from 'react';

const GameNavIcon = ({ categories }) => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="nav nav-category nav-auto">
      {categories.map(category => (
        <div 
          key={category.id}
          className={`btn ${category.id === activeCategory ? 'selected' : ''}`}
          data-category-type-id="0"
          onClick={() => setActiveCategory(category.id)}
        >
          <div className="icon">
            <span className="item-icon" style={{ backgroundImage: `url(${category.icon})` }}></span>
          </div>
          <p>{category.name}</p>
        </div>
      ))}
      
      <div className="nav-wrap">
        <div id="nav-title" className="content-title">
          <h2>
            <span>{categories.find(c => c.id === activeCategory)?.name}</span>
          </h2>
        </div>
        
        <div className="nav-content-wrap">
          <div className="nav-content-inner" style={{ transform: 'translateX(0%)' }}>
            {/* Game content would go here based on selected category */}
            <div className="content-box">
              <div className="layout-brand">
                <div className="card1">
                  <ul>
                    {/* Game items would be rendered here dynamically */}
                    <li>Game items would load here based on category</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameNavIcon;