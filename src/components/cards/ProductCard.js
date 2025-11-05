// src/components/cards/ProductCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';

export const ProductCard = ({ product }) => {
  const { activeDesign, theme } = useTheme();
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
    addToCart(product, activeDesign);
  };
  
  if (activeDesign === 'material') {
    return (
      <View style={[
        styles.materialCard,
        { backgroundColor: theme.colors.surface },
        theme.elevation.level2,
      ]}>
        <Text style={styles.productEmoji}>{product.image}</Text>
        <Text style={[styles.productName, { color: theme.colors.text }]}>
          {product.name}
        </Text>
        <Text style={[styles.productPrice, { color: theme.colors.primary }]}>
          ${product.price}
        </Text>
        <TouchableOpacity
          style={[styles.materialCardButton, { backgroundColor: theme.colors.primary }]}
          onPress={handleAddToCart}
        >
          <Text style={[styles.materialCardButtonText, { color: theme.colors.onPrimary }]}>
            AGREGAR
          </Text>
        </TouchableOpacity>
      </View>
    );
  } else {
    return (
      <View style={[
        styles.higCard,
        { 
          backgroundColor: theme.colors.secondaryBackground,
          borderColor: theme.colors.separator,
        },
      ]}>
        <Text style={styles.productEmoji}>{product.image}</Text>
        <Text style={[styles.productName, { color: theme.colors.text }]}>
          {product.name}
        </Text>
        <Text style={[styles.productPrice, { color: theme.colors.textSecondary }]}>
          ${product.price}
        </Text>
        <TouchableOpacity
          style={[styles.higCardButton, { backgroundColor: theme.colors.primary }]}
          onPress={handleAddToCart}
        >
          <Text style={styles.higCardButtonText}>Agregar al Carrito</Text>
        </TouchableOpacity>
      </View>
    );
  }
};

const styles = StyleSheet.create({
  materialCard: {
    width: '48%',
    borderRadius: 4,
    padding: 16,
    marginBottom: 16,
  },
  higCard: {
    width: '48%',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  productEmoji: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  materialCardButton: {
    borderRadius: 4,
    paddingVertical: 8,
    alignItems: 'center',
  },
  materialCardButtonText: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
  },
  higCardButton: {
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  higCardButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});