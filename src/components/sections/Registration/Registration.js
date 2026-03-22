// src/components/sections/Registration/Registration.js
import React from 'react';


const Registration = () => {
  const steps = [
    {
      title: 'Registration Form',
      description: 'Join Superbaji as a partner by completing the registration form. Simply click "Register" and provide accurate details.'
    },
    {
      title: 'Approval Timeline',
      description: 'After submitting the Superbaji partner form, you\'ll receive a review and email confirmation within 24 hours.'
    },
    {
      title: 'Commission Now',
      description: 'Your monthly earnings will be credited to the Superbaji affiliate account registered during sign-up.'
    }
  ];

  return (
    <section className="registration-section">
      <div className="container">
        <div className="register_wrapper" style={{backgroundImage: "url('https://superbajipartner.com/wp-content/uploads/2025/02/sd-bg.png')"}}>
          <h2 className="heading wow fadeInUp">Registration Steps</h2>
          <div className="row">
            {steps.map((step, index) => (
              <div key={index} className="col-12 col-lg-4">
                <div className="register-item-wrapper">
                  <div className="register-item wow slideInLeft" data-wow-delay={`${100 + (index * 100)}ms`}>
                    <div className="register-title">
                      <h3 style={{color: '#ff3237'}}>{step.title}</h3>
                    </div>
                    <div className="register-description">
                      <p>{step.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;