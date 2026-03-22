// src/components/common/MobileMenu/MobileMenu.js
import React, { useEffect } from 'react';


const MobileMenu = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <div className={`sidenav-menu ${isOpen ? 'active' : ''}`}>
      <div className="sidenav-wrapper">
        <div className="hide-sidenav" onClick={onClose}>
          <i className="fa fa-times"></i>
        </div>
        <div className="sidenav-menu-wrapper">
          <ul className="navbar-nav">
            <li className="login menu-item">
              <a href="https://superbaji.fun/page/affiliate/login.jsp">Login</a>
            </li>
            <li className="login menu-item">
              <a href="https://superbaji.fun/page/affiliate/login.jsp">Sign Up</a>
            </li>
            <li className="menu-item">
              <a href="http://t.me/superbaji_customer_support">Contact Us</a>
            </li>
            <li className="menu-item">
              <a href="https://superbajipartner.com/bd-en/terms-conditions/">Terms & Conditions</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;