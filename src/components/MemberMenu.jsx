// components/MemberMenu.js
import React from 'react';

const MemberMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="member-menu">
      <div className="close" onClick={onClose}></div>
      
      <div className="member-header bonuswallet">
        <div className="member-header-content">
          <div className="user-info">
            <div className="pic pic-lv1" style={{ 
              backgroundImage: `url("https://img.s628b.com/sb/h5/assets/images/player/vip/memberpic-lv1.svg")` 
            }}></div>
            
            <div className="infor">
              <div className="account">
                <span>Samun</span>
              </div>
              
              <div className="my-id active">
                ID <span id="memberMenu_header_userId">msaikat125623</span>
              </div>
              
              <div className="vip-points active">
                <p>VIP Points (VP)</p>
                <span>2692</span>
                <a className="my-vip-btn" title="my-vip" href="/bd/en/member/vip-points-exchange">
                  My VIP
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="member-menu-content bonuswallet">
        <div className="member-menu-box balance-box">
          <div className="balance">
            <div className="text">
              Main Wallet
              <div className="icon refresh" style={{ 
                maskImage: `url("https://img.s628b.com/sb/h5/assets/images/icon-set/icon-refresh-type01.svg")` 
              }}></div>
              <div className="icon eyes" style={{ 
                maskImage: `url("https://img.s628b.com/sb/h5/assets/images/icon-set/icon-eye-open-type01.svg")` 
              }}></div>
            </div>
            <span className="amount">৳ 0.25</span>
          </div>
          
          <div className="balance">
            <div className="text">
              Bonus Wallet
              <div className="icon refresh" style={{ 
                maskImage: `url("https://img.s628b.com/sb/h5/assets/images/icon-set/icon-refresh-type01.svg")` 
              }}></div>
              <div className="icon bonuswallet" style={{ 
                maskImage: `url("https://img.s628b.com/sb/h5/assets/images/icon-set/icon-bonuswallet.svg")` 
              }}></div>
            </div>
            <span className="amount">৳ 0</span>
          </div>
        </div>
        
        {/* Additional menu items would go here */}
        
        <div className="member-menu-logout">
          <a>
            <span className="item-icon" style={{ 
              maskImage: `url("https://img.s628b.com/sb/h5/assets/images/icon-set/index-theme-icon/header-logout-icon.svg")` 
            }}></span>
            <div className="text">
              <p>Log out</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MemberMenu;