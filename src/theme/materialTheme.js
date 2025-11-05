// src/theme/materialTheme.js
import { MD3LightTheme } from 'react-native-paper';

export const materialTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6200EE',
    primaryContainer: '#BB86FC',
    secondary: '#03DAC6',
    secondaryContainer: '#03DAC6',
    tertiary: '#03DAC6',
    error: '#B00020',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceVariant: '#F5F5F5',
  },
};

// src/theme/higTheme.js
export const higTheme = {
  primaryColor: '#007AFF',
  secondaryColor: '#5856D6',
  tertiaryColor: '#FF2D55',
  backgroundColor: '#F2F2F7',
  surfaceColor: '#FFFFFF',
  dividerColor: '#C6C6C8',
  textColor: '#000000',
  secondaryTextColor: '#8E8E93',
  errorColor: '#FF3B30',
  successColor: '#34C759',
  warningColor: '#FF9500',
};