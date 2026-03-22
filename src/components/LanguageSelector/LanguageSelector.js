// src/components/common/LanguageSelector/LanguageSelector.js
import React, { useState } from 'react';
import Modal from '../common/Modal/Modal';
import { useLanguage } from '../../hooks/useLanguage';


const LanguageSelector = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { selectedLanguage, setLanguage } = useLanguage();

  const languages = [
    { code: 'bn', flag: '/wp-content/uploads/2025/02/BD.png', name: 'Bengali', path: '/bd-bn' },
    { code: 'en', flag: '/wp-content/uploads/2025/02/BD.png', name: 'English', path: '/bd-en' }
  ];

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleLanguageSelect = (language) => {
    setLanguage(language);
    closeModal();
  };

  return (
    <>
      <div className="header-nav">
        <div className="language_part" onClick={openModal}>
          <span>
            <div className="selected_language">
              <img className="img-fluid" src={selectedLanguage.flag} alt={selectedLanguage.name} />
              <span className="language-text">{selectedLanguage.code}</span>
              <i className="fa fa-caret-down"></i>
            </div>
          </span>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal} title="Currency and Language">
        <div className="row">
          <div className="col-12">
            {languages.map((language) => (
              <div key={language.code} className="countrylang row mb-3">
                <div className="col-4">
                  <img className="img-fluid" src={language.flag} alt={language.name} />
                </div>
                <div className="col-8">
                  <button 
                    className="btn btn-primary w-100"
                    onClick={() => handleLanguageSelect(language)}
                  >
                    {language.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
};

export default LanguageSelector;