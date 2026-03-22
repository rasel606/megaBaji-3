// src/components/sections/AffiliateCTA/AffiliateCTA.js
import React from 'react';


const AffiliateCTA = () => {
  return (
    <section className="affilate-section">
      <div className="affilate_wrapper" style={{backgroundImage: "url('https://superbajipartner.com/wp-content/uploads/2025/02/artbord-bg.png')"}}>
        <div className="container">
          <h2 className="heading wow fadeInUp">Become a Superbaji Affiliate Today!</h2>
          <div className="row">
            <div className="col-6 col-lg-6">
              <div className="affilate_image_wrapper wow fadeInUp" data-wow-delay="1100ms">
                <img src="https://superbajipartner.com/wp-content/uploads/2025/08/mobile-mockup-updated.png" alt="Superbaji Mobile App" />
              </div>
            </div>
            <div className="col-6 col-lg-6">
              <div className="button_links wow fadeInUp" data-wow-delay="1200ms">
                <a 
                  className="register button--affilate button--border-thin button--text-thick button--inverted" 
                  style={{backgroundColor: '#ff3237', color: '#ffffff'}} 
                  href="https://superbaji.fun/page/affiliate/login.jsp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-text="Sign Up"
                >
                  Sign Up
                </a>
                <a 
                  className="login button--affilate button--text-thick button--inverted button--accent" 
                  style={{backgroundColor: '#4574a8', color: '#ffffff'}} 
                  href="https://superbaji.fun/page/affiliate/login.jsp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-text="Login"
                >
                  Login
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AffiliateCTA;