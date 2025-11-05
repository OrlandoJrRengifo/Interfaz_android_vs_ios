// src/context/ThemeContext.js
import React, { createContext, useState, useContext } from 'react';
import { Platform } from 'react-native';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // 'material', 'hig', o null (auto)
  const [designSystem, setDesignSystem] = useState(null);
  
  // Si es null, detecta automáticamente. Si no, usa el forzado
  const activeDesign = designSystem || (Platform.OS === 'ios' ? 'hig' : 'material');
  
  const toggleDesign = () => {
    setDesignSystem(activeDesign === 'material' ? 'hig' : 'material');
  };
  
  const setDesign = (design) => {
    setDesignSystem(design);
  };
  
  return (
    <ThemeContext.Provider 
      value={{ 
        activeDesign,
        designSystem,
        toggleDesign,
        setDesign,
        isMaterial: activeDesign === 'material',
        isHIG: activeDesign === 'hig',
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de ThemeProvider');
  }
  return context;
};
