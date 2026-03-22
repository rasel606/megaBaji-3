// components/sections/ServicesSection/ServicesSection.js
import React from 'react';


const ServicesSection = ({ services }) => {
  return (
    <section className="services-section">
      <div className="container">
        <h2 className="heading wow fadeInUp">Our Products</h2>
        <div className="row">
          {services.map((service, index) => (
            <div key={service.id} className="col-6 col-lg-3">
              <div 
                className="service-item wow fadeInUp" 
                data-wow-delay={`${(index + 4) * 100}ms`}
              >
                <img className="img-fluid" src={service.image} alt={service.title} />
                <div className="service-title">
                  <h3 style={{backgroundColor: '#052146', color: '#ffffff'}}>
                    {service.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;