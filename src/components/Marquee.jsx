// components/Marquee.js
import React from 'react';

const Marquee = ({ text }) => {
  return (
    <div className="announcement-row">
      <span className="item-icon" style={{ 
        maskImage: `url("https://img.s628b.com/sb/h5/assets/images/icon-set/index-theme-icon/index-announcement-icon.svg")` 
      }}></span>
      
      <div className="marquee">
        <ul style={{ display: 'flex', width: 'fit-content', transform: 'translate(-238px)' }}>
          <li>
            <span dangerouslySetInnerHTML={{ __html: text }}></span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Marquee;