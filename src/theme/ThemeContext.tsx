import React, { createContext, useContext, useState } from 'react';

type ThemeMode = 'light' | 'dark';

interface ThemeContextData {
  mode: ThemeMode;
  toggleTheme: () => void;
  colors: typeof lightColors;
}

const lightColors = {
  background: '#fff',
  backgroundSecondary: 'rgba(0, 0, 0, 0.05)',
  headerBackground: '#9e6dd6',
  cardBackground: 'rgba(255, 255, 255, 0.7)',
  cardBorder: '#c4c4c4',
  text: '#000',
  textSecondary: '#717171',
  textMuted: '#c4c4c4',
  titleColor: '#9e6dd6',
  titleBorder: '#d8b7ff',
  buttonUserBg: 'rgba(255, 255, 255, 0.7)',
  green: '#4caf50',
  red: '#f44336',
  blue: '#2196f3',
  income: '#00ff00',
  expense: '#ff0000',
  balancePositive: '#028f02',
  skeleton: '#c4c4c4',
  movementBorder: '#c4c4c4',
  white: '#fff',
};

const darkColors: typeof lightColors = {
  background: '#161616',
  backgroundSecondary: '#212121',
  headerBackground: '#2a2a2a',
  cardBackground: '#2a2a2a',
  cardBorder: '#383838',
  text: '#fff',
  textSecondary: '#a1a1a1',
  textMuted: '#717171',
  titleColor: '#d8b7ff',
  titleBorder: '#9e6dd6',
  buttonUserBg: 'rgba(255, 255, 255, 0.15)',
  green: '#4caf50',
  red: '#f44336',
  blue: '#64b5f6',
  income: '#4caf50',
  expense: '#f44336',
  balancePositive: '#4caf50',
  skeleton: '#383838',
  movementBorder: '#383838',
  white: '#fff',
};

const ThemeContext = createContext<ThemeContextData>({} as ThemeContextData);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');

  const toggleTheme = () => {
    setMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const colors = mode === 'light' ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
