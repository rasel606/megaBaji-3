// components/PlayerToolbar.js
import React from 'react';

const PlayerToolbar = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: 'https://img.s628b.com/sb/h5/assets/images/icon-set/toolbar-icon/toolbar-icon-home.svg' },
    { id: 'promotion', label: 'Promotions', icon: 'https://img.s628b.com/sb/h5/assets/images/icon-set/toolbar-icon/toolbar-icon-promotion.svg' },
    { id: 'deposit', label: 'Deposit', icon: 'https://img.s628b.com/sb/h5/assets/images/icon-set/toolbar-icon/toolbar-icon-deposit.svg' },
    { id: 'mine', label: 'My Account', icon: 'https://img.s628b.com/sb/h5/assets/images/icon-set/toolbar-icon/toolbar-icon-mine.svg' }
  ];

  return (
    <div id="toolbar" className="toolbar">
      <ul>
        {tabs.map(tab => (
          <li key={tab.id} className={activeTab === tab.id ? 'active' : ''}>
            <a onClick={() => onTabChange(tab.id)}>
              <span 
                className="item-icon" 
                style={{ backgroundImage: `url(${tab.icon})` }}
              ></span>
              <span 
                className="item-icon-active" 
                style={{ backgroundImage: `url(${tab.icon})` }}
              ></span>
              <p>{tab.label}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PlayerToolbar;