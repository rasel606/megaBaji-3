// src/components/sections/WhySection/WhySection.js
import React from 'react';
import Card from '../../common/Card/Card';
import './WhySection.css';

const WhySection = () => {
  const features = [
    {
      id: 1,
      title: 'Free Agent Account',
      image: '/wp-content/uploads/2025/02/1.png',
      description: 'Quick set up your free Superbaji agent account with ease and independence.',
      titleBackground: 'linear-gradient(45deg, #61e2ca 0%, #85faa4 45%)',
      delay: '1100ms'
    },
    {
      id: 2,
      title: 'Quick Payments',
      image: '/wp-content/uploads/2025/02/2.png',
      description: 'We promise fast payouts and hassle-free transactions, so you can receive it quickly.',
      titleBackground: 'linear-gradient(45deg, #f0cec3 0%, #f1cec7 45%)',
      delay: '1200ms'
    },
    // Add other features similarly
  ];

  return (
    <section className="about-section">
      <div className="container">
        <h2 className="heading" style={{ color: '#ff3237' }}>
          Why Superbaji Affiliate
        </h2>
        <div className="row">
          {features.map((feature) => (
            <div key={feature.id} className="col-6 col-lg-3">
              <Card
                title={feature.title}
                image={feature.image}
                description={feature.description}
                titleBackground={feature.titleBackground}
                delay={feature.delay}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;