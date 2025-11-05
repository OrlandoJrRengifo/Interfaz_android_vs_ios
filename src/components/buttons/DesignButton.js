// src/components/buttons/DesignButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export const DesignButton = ({ title, onPress, secondary, style }) => {
  const { activeDesign, theme } = useTheme();
  
  if (activeDesign === 'material') {
    return (
      <TouchableOpacity
        style={[
          styles.materialButton,
          { backgroundColor: secondary ? theme.colors.secondary : theme.colors.primary },
          theme.elevation.level2,
          style,
        ]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={[styles.materialButtonText, { color: theme.colors.onPrimary }]}>
          {title.toUpperCase()}
        </Text>
      </TouchableOpacity>
    );
  } else {
    return (
      <TouchableOpacity
        style={[
          styles.higButton,
          { backgroundColor: secondary ? theme.colors.secondary : theme.colors.primary },
          style,
        ]}
        onPress={onPress}
        activeOpacity={0.6}
      >
        <Text style={styles.higButtonText}>{title}</Text>
      </TouchableOpacity>
    );
  }
};

const styles = StyleSheet.create({
  materialButton: {
    borderRadius: 4,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 16,
    alignItems: 'center',
  },
  materialButtonText: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 1.25,
  },
  higButton: {
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginTop: 16,
    alignItems: 'center',
  },
  higButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
});