// src/hooks/useLanguage.js
import { useState, useEffect } from 'react';

export const useLanguage = () => {
  const [selectedLanguage, setSelectedLanguage] = useState({
    code: 'en',
    flag: '/wp-content/uploads/2025/02/BD.png',
    name: 'English'
  });

  useEffect(() => {
    // Load language preference from localStorage if available
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
      setSelectedLanguage(JSON.parse(savedLanguage));
    }
  }, []);

  const setLanguage = (language) => {
    setSelectedLanguage(language);
    localStorage.setItem('selectedLanguage', JSON.stringify(language));
    // You might want to trigger a language change event here
  };

  return { selectedLanguage, setLanguage };
};