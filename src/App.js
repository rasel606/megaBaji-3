// App.js
import React, { useState } from 'react';
import Header from './components/common/Header/Header';
import Footer from './components/common/Footer/Footer';
import HeroSection from './components/sections/Hero/Hero';
import IntroductionSection from './components/sections/Introduction/Introduction';
import ServicesSection from './components/sections/Services/Services';
import CommissionSection from './components/sections/Commission/Commission';
// import AboutSection from './components/sections/About/About';
import RegistrationSection from './components/sections/Registration/Registration';
// import AffiliateSection from './components/sections/Affiliate/Affiliate';
import { getServices, getWhyItems } from './services/contentService';
import './App.css';

function App() {
  const [language, setLanguage] = useState('en');
  const services = getServices();
  const whyItems = getWhyItems();

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    // You might want to trigger content reload based on language
  };

  return (
    <div className="home wp-singular page-template page-template-home-page page-template-home-page-php page page-id-163 page-parent wp-custom-logo wp-theme-affliate no-sidebar wpb-js-composer js-comp-ver-8.2 vc_responsive">
      <div id="page" className="site">
        <Header language={language} onLanguageChange={handleLanguageChange} />
        
        <main>
          <HeroSection />
          <IntroductionSection />
          <ServicesSection services={services} />
          <div className="wave"></div>
          <CommissionSection />
          {/* <AboutSection whyItems={whyItems} /> */}
          <RegistrationSection />
          {/* <AffiliateSection /> */}
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;