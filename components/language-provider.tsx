'use client';

import * as React from 'react';
import { useLanguage, setLanguage, type Language } from '@/lib/i18n';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = React.createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = React.useState<Language>('th');

  React.useEffect(() => {
    setLanguageState(useLanguage());
  }, []);

  const handleSetLanguage = React.useCallback((lang: Language) => {
    setLanguageState(lang);
    setLanguage(lang);
  }, []);

  const value = React.useMemo(
    () => ({
      language,
      setLanguage: handleSetLanguage,
    }),
    [language, handleSetLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguageContext = () => {
  const context = React.useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguageContext must be used within a LanguageProvider');
  }
  return context;
};

