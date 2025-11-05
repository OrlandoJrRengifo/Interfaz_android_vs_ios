// src/components/headers/DesignHeader.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';

export const DesignHeader = ({ title, showBack, onBackPress, showCart }) => {
  const { activeDesign, theme } = useTheme();
  const { getCartCount } = useCart();
  const cartCount = getCartCount();
  
  if (activeDesign === 'material') {
    return (
      <View style={[
        styles.materialHeader, 
        { backgroundColor: theme.colors.primary },
        theme.elevation.level3,
      ]}>
        <Text style={[styles.materialHeaderTitle, { color: theme.colors.onPrimary }]}>
          {title}
        </Text>
        {showCart && (
          <View style={[styles.cartBadge, { backgroundColor: theme.colors.error }]}>
            <Text style={styles.cartBadgeText}>{cartCount}</Text>
          </View>
        )}
      </View>
    );
  } else {
    return (
      <View style={[
        styles.higHeader,
        { borderBottomColor: theme.colors.separator }
      ]}>
        {showBack ? (
          <TouchableOpacity onPress={onBackPress}>
            <Text style={[styles.higBackButton, { color: theme.colors.primary }]}>
              ← Atrás
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 60 }} />
        )}
        
        <Text style={[styles.higHeaderTitle, { color: theme.colors.text }]}>
          {title}
        </Text>
        
        {showCart ? (
          <View style={[styles.cartBadgeIOS, { backgroundColor: theme.colors.primary }]}>
            <Text style={styles.cartBadgeText}>{cartCount}</Text>
          </View>
        ) : (
          <View style={{ width: 60 }} />
        )}
      </View>
    );
  }
};

const styles = StyleSheet.create({
  materialHeader: {
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  materialHeaderTitle: {
    fontSize: 20,
    fontWeight: '500',
  },
  higHeader: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
  },
  higHeaderTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  higBackButton: {
    fontSize: 17,
  },
  cartBasdge: {
    position: 'absolute',
    right: 16,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeIOS: {
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});