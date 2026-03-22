// components/common/Header/Header.js
import React, { useState } from 'react';
import LanguageModal from '../../LanguageSelector/LanguageSelector';


const Header = ({ language, onLanguageChange }) => {
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  return (
    <header className="header-section">
      <div className="container">
        <div className="row">
          <div className="col-1 col-md-1 d-lg-none">
            <div className="sidenav">
              <div className="hamburger-menu" id="sidenav">
                <i className="fa fa-bars fa-2x color-golden"></i>
              </div>
            </div>
          </div>
          <div className="col-4 col-md-3">
            <div className="header-logo">
              <a href="https://superbajipartner.com">
                <img 
                  src="http://superbajipartner.com/wp-content/uploads/2025/03/sb-aff-logo-267x92-1.png" 
                  className="img-fluid logo-white" 
                  alt="Jeetbangla logo" 
                />
              </a>
            </div>
          </div>
          <div className="col-3 col-md-6 col-lg-7">
            <div className="navigation-wrapper">
              <div className="nav-container">
                <ul className="navbar-nav">
                  <li className="login menu-item menu-item-type-custom menu-item-object-custom">
                    <a href="https://superbaji.fun/page/affiliate/login.jsp">Login</a>
                  </li>
                  <li className="register menu-item menu-item-type-custom menu-item-object-custom">
                    <a href="https://superbaji.fun/page/affiliate/login.jsp">Register</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="navigation-wrapper" id="mobile-head">
              <div className="nav-container">
                <ul className="navbar-nav">
                  <li className="login menu-item menu-item-type-custom menu-item-object-custom">
                    <a href="https://superbaji.fun/page/affiliate/login.jsp">Login</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-4 col-md-2">
            <div className="header-nav">
              <div 
                className="language_part" 
                onClick={() => setShowLanguageModal(true)}
              >
                <span>
                  <a href="javascript:void(0);">
                    <div className="selected_language">
                      <img 
                        className="img-fluid" 
                        src="https://superbajipartner.com/wp-content/uploads/2025/02/BD.png" 
                        alt="" 
                      />
                      <span className="language-text">{language}</span>
                      <i className="fa fa-caret-down"></i>
                    </div>
                  </a>
                </span>
              </div>
              {showLanguageModal && (
                <LanguageModal 
                  onClose={() => setShowLanguageModal(false)}
                  onLanguageChange={onLanguageChange}
                  currentLanguage={language}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;