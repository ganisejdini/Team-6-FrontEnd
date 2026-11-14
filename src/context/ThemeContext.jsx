import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

/**
 * Light / dark mode (R-18). The theme is applied to <html data-theme="...">,
 * so every screen updates at once.
 * @param {{children: React.ReactNode}} props
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(() => ({
    theme,
    toggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
  }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** @returns {{theme: string, toggleTheme: Function}} */
export const useTheme = () => useContext(ThemeContext);
