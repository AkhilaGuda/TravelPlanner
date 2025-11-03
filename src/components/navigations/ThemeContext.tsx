import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface ToggleContext {
  theme: string;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ToggleContext | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<string>('light');

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme =(): ToggleContext =>{
    const context =useContext(ThemeContext);
    if (!context){
        throw new Error("useTheme must be used within a Themeprovider");
    }
    return context;
};
