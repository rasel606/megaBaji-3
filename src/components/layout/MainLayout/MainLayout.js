// src/components/layout/MainLayout/MainLayout.js
import React from 'react';
import Header from '../../common/Header/Header';
import Footer from '../../common/Footer/Footer';


const MainLayout = ({ children }) => {
  return (
    <div className="site">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;