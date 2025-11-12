'use client';

import * as React from 'react';
import {
  shouldShowChristmasTheme,
  getChristmasThemePreference,
  setChristmasThemePreference,
  type ChristmasThemePreference,
} from '@/lib/christmas-theme';
import { trackThemeToggle } from '@/lib/analytics';

interface ChristmasThemeContextValue {
  isChristmasActive: boolean;
  preference: ChristmasThemePreference;
  setPreference: (preference: ChristmasThemePreference) => void;
}

const ChristmasThemeContext = React.createContext<ChristmasThemeContextValue | undefined>(
  undefined
);

export function ChristmasThemeProvider({ children }: { children: React.ReactNode }) {
  const [isChristmasActive, setIsChristmasActive] = React.useState(false);
  const [preference, setPreferenceState] = React.useState<ChristmasThemePreference>('auto');

  React.useEffect(() => {
    const pref = getChristmasThemePreference();
    setPreferenceState(pref);
    setIsChristmasActive(shouldShowChristmasTheme(pref));
  }, []);

  const setPreference = React.useCallback((pref: ChristmasThemePreference) => {
    setPreferenceState(pref);
    setChristmasThemePreference(pref);
    const active = shouldShowChristmasTheme(pref);
    setIsChristmasActive(active);
    trackThemeToggle(active ? 'christmas' : 'default', pref);
  }, []);

  React.useEffect(() => {
    const root = document.documentElement;
    if (isChristmasActive) {
      root.classList.add('christmas');
    } else {
      root.classList.remove('christmas');
    }
  }, [isChristmasActive]);

  const value = React.useMemo(
    () => ({
      isChristmasActive,
      preference,
      setPreference,
    }),
    [isChristmasActive, preference, setPreference]
  );

  return (
    <ChristmasThemeContext.Provider value={value}>{children}</ChristmasThemeContext.Provider>
  );
}

export const useChristmasTheme = () => {
  const context = React.useContext(ChristmasThemeContext);
  if (context === undefined) {
    throw new Error('useChristmasTheme must be used within a ChristmasThemeProvider');
  }
  return context;
};

