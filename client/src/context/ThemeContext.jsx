import { createContext, useContext } from 'react';

const ThemeContext = createContext({ isDark: true });

export const ThemeProvider = ({ children }) => (
  <ThemeContext.Provider value={{ isDark: true }}>
    {children}
  </ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);
