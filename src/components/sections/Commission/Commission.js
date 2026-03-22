// src/components/sections/Commission/Commission.js
import React, { useState, useEffect } from 'react';
import { getServices, getWhyItems } from '../../../services/contentService';


const Commission = () => {
  const [commissionData, setCommissionData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCommissionData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getServices();
        setCommissionData(data);
      } catch (err) {
        console.error('Error fetching commission data:', err);
        setError('Failed to load commission data. Using demo data.');
        // The service already returns fallback data, so we don't need to set it here
      } finally {
        setLoading(false);
      }
    };

    fetchCommissionData();
  }, []);

  const commissionSteps = [
    {
      icon: '/wp-content/uploads/2025/02/1-1.png',
      title: 'Player Win/Loss',
      background: '/wp-content/uploads/2025/02/02.png'
    },
    {
      icon: '/wp-content/uploads/2025/02/2-1.png',
      title: '23% Deduction',
      background: '/wp-content/uploads/2025/02/02.png'
    },
    {
      icon: '/wp-content/uploads/2025/02/5-1.png',
      title: 'Bonus/Promotions',
      background: '/wp-content/uploads/2025/02/02.png'
    },
    {
      icon: '/wp-content/uploads/2025/02/3-1.png',
      title: '2% Payment Fee',
      background: '/wp-content/uploads/2025/02/02.png'
    },
    {
      icon: '/wp-content/uploads/2025/02/4-1.png',
      title: 'Affiliate Earns Upto 55% of Net Profit',
      background: '/wp-content/uploads/2025/02/02.png'
    }
  ];

  return (
    <section className="commision-section">
      <div className="container">
        <h2 className="heading wow fadeInUp">Commission Plan</h2>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        {loading ? (
          <div className="loading">Loading commission data...</div>
        ) : (
          <>
            <div className="commission-wrap">
              <div className="commission-holder">
                {commissionSteps.map((step, index) => (
                  <div 
                    key={index}
                    className="com-card wow fadeInUp" 
                    data-wow-delay={`${1000 + (index * 100)}ms`}
                    style={{ backgroundImage: `url(${step.background})` }}
                  >
                    <div className="commision">
                      <div className="icon">
                        <img src={step.icon} alt={step.title} />
                      </div>
                      <div className="commission_label">
                        <h4 style={{ color: '#193759' }}>{step.title}</h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="commision_table wow fadeInDown" id="commision_table">
              <table className="foo-table">
                <thead>
                  <tr>
                    <th>Active Players</th>
                    <th>Net Profit</th>
                    <th>Commission %</th>
                  </tr>
                </thead>
                <tbody>
                  {commissionData.map((item, index) => (
                    <tr key={index}>
                      <td>{item.activePlayers}</td>
                      <td>{item.netProfit}</td>
                      <td>{item.commission}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Commission;