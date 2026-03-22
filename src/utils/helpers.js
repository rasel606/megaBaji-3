// src/utils/helpers.js
export const formatCurrency = (amount, currency = '৳') => {
  return `${currency}${amount.toLocaleString()}`;
};

export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};