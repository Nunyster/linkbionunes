import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LanguageContextType } from '../types';
import { translations } from '../utils/translations';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<'pt' | 'en'>('pt');

  useEffect(() => {
    const storedLanguage = localStorage.getItem('language') as 'pt' | 'en';
    if (storedLanguage && ['pt', 'en'].includes(storedLanguage)) {
      setLanguage(storedLanguage);
    } else {
      // Detectar idioma do navegador
      const browserLanguage = navigator.language.toLowerCase();
      if (browserLanguage.startsWith('pt')) {
        setLanguage('pt');
      } else {
        setLanguage('en');
      }
    }
  }, []);

  const handleSetLanguage = (lang: 'pt' | 'en'): void => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key; // Retorna a chave se não encontrar a tradução
      }
    }

    return typeof value === 'string' ? value : key;
  };

  const value: LanguageContextType = {
    language,
    setLanguage: handleSetLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage deve ser usado dentro de um LanguageProvider');
  }
  return context;
};