// src/components/sections/WhySection/WhySection.js
import React from 'react';
import Card from '../../common/Card/Card';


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
    {
      id: 3,
      title: 'Real-Time Metrics',
      image: '/wp-content/uploads/2025/02/3.png',
      description: 'Receive real-time campaign updates with statistics updated every minute.',
      titleBackground: 'linear-gradient(45deg, #57b3ff 0%, #41f3d1 45%)',
      delay: '1300ms'
    },
    {
      id: 4,
      title: 'Marketing Assets',
      image: '/wp-content/uploads/2025/02/4.png',
      description: 'Get exclusive promotional materials and proven case studies from us.',
      titleBackground: 'linear-gradient(45deg, #61e2ca 0%, #85faa4 45%)',
      delay: '1400ms'
    },
    {
      id: 5,
      title: 'Exclusive Rewards',
      image: '/wp-content/uploads/2025/02/5.png',
      description: 'Take benefits of 100% bonuses, free spins, & risk-free wagers, along with other exciting offers.',
      titleBackground: 'linear-gradient(45deg, #f0cec3 0%, #f1cec7 45%)',
      delay: '1500ms'
    },
    {
      id: 6,
      title: 'Personal Manager',
      image: '/wp-content/uploads/2025/02/7.png',
      description: 'Our support team is available 24/7— feel free to reach out anytime with your questions.',
      titleBackground: 'linear-gradient(45deg, #57b3ff 0%, #41f3d1 45%)',
      delay: '1600ms'
    },
    {
      id: 7,
      title: 'Fast Approvals',
      image: '/wp-content/uploads/2025/02/6.png',
      description: 'Expect a response of our team, they will review and approve your submission within 24 hours.',
      titleBackground: 'linear-gradient(45deg, #61e2ca 0%, #85faa4 45%)',
      delay: '1700ms'
    },
    {
      id: 8,
      title: 'Fair & Transparency',
      image: '/wp-content/uploads/2025/02/8.png',
      description: 'Easy-to-use software with clear tracking of daily downtime monitoring.',
      titleBackground: 'linear-gradient(45deg, #f0cec3 0%, #f1cec7 45%)',
      delay: '1800ms'
    }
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