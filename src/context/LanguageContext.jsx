import React, { createContext, useContext, useState } from 'react';

// Define available languages
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.checklist': 'Checklist',
    'nav.destinations': 'Destinations',
    'nav.converter': 'Converter',
    'nav.planner': 'Planner',
    // Add more translations as needed
  },
  hi: {
    'nav.home': 'होम',
    'nav.checklist': 'चेकलिस्ट',
    'nav.destinations': 'गंतव्य',
    'nav.converter': 'कनवर्टर',
    'nav.planner': 'प्लानर',
    // Add more translations as needed
  },
};

// Create context
const LanguageContext = createContext(undefined);

// Provider component
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
