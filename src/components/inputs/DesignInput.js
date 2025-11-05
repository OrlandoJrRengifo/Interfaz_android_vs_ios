// src/components/inputs/DesignInput.js
import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export const DesignInput = ({ placeholder, value, onChangeText, secureTextEntry, style }) => {
  const { activeDesign, theme } = useTheme();
  
  if (activeDesign === 'material') {
    return (
      <View style={[styles.materialInputContainer, style]}>
        <Text style={[styles.materialLabel, { color: theme.colors.textSecondary }]}>
          {placeholder}
        </Text>
        <TextInput
          style={[styles.materialInput, { borderBottomColor: theme.colors.primary }]}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          placeholderTextColor={theme.colors.textSecondary}
        />
      </View>
    );
  } else {
    return (
      <View style={[
        styles.higInputContainer, 
        { 
          backgroundColor: theme.colors.secondaryBackground,
          borderColor: theme.colors.separator,
        },
        style,
      ]}>
        <TextInput
          style={[styles.higInput, { color: theme.colors.text }]}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          placeholderTextColor={theme.colors.textSecondary}
        />
      </View>
    );
  }
};

const styles = StyleSheet.create({
  materialInputContainer: {
    marginBottom: 20,
  },
  materialLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  materialInput: {
    fontSize: 16,
    paddingVertical: 8,
    borderBottomWidth: 2,
  },
  higInputContainer: {
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
  },
  higInput: {
    fontSize: 17,
    padding: 12,
  },
});