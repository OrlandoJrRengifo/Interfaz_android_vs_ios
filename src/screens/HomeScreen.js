// src/screens/HomeScreen.js
import React from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Appbar, Card, Button, Badge, Chip, Divider } from 'react-native-paper';
import { 
  ThemeProvider as IOSThemeProvider, 
  NavigationBar,
  RowItem,
  Button as IOSButton 
} from 'react-native-ios-kit';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { higTheme } from '../theme/higTheme';

export const HomeScreen = ({ navigation }) => {
  const { activeDesign, isMaterial, toggleDesign } = useTheme();
  const { addToCart, getCartCount } = useCart();
  
  // Render Material Design con Paper
  const renderMaterial = () => (
    <View style={styles.container}>
      <Appbar.Header elevated>
        <Appbar.Content title="Productos" />
        <Appbar.Action 
          icon="cart" 
          onPress={() => {}}
        />
        <Badge style={styles.materialBadge}>{getCartCount()}</Badge>
      </Appbar.Header>
      
      <ScrollView style={styles.content}>
        <View style={styles.productsContainer}>
          {products.map((product) => (
            <Card key={product.id} style={styles.materialCard} mode="elevated">
              <Card.Content>
                <Text style={styles.productEmoji}>{product.image}</Text>
                <Text style={styles.materialProductName}>{product.name}</Text>
                <Text style={styles.materialProductPrice}>${product.price}</Text>
                <Text style={styles.materialProductDesc} numberOfLines={2}>
                  {product.description}
                </Text>
                <Chip icon="package-variant" style={styles.stockChip}>
                  Stock: {product.stock}
                </Chip>
              </Card.Content>
              <Card.Actions>
                <Button 
                  mode="contained" 
                  onPress={() => addToCart(product, 'material')}
                  icon="cart-plus"
                >
                  Agregar
                </Button>
              </Card.Actions>
            </Card>
          ))}
        </View>
        
        <Divider style={styles.divider} />
        
        {renderComparisonSection()}
        {renderDesignButton()}
      </ScrollView>
    </View>
  );
  
  // Render iOS HIG con iOS Kit
  const renderHIG = () => (
    <IOSThemeProvider theme={higTheme}>
      <View style={[styles.container, styles.iosBackground]}>
        <NavigationBar
          title="Productos"
          leftButton={{
            title: '← Atrás',
            onPress: () => navigation.goBack(),
          }}
          rightButton={{
            title: `🛒 ${getCartCount()}`,
            onPress: () => {},
          }}
        />
        
        <ScrollView style={styles.content}>
          <View style={styles.productsContainer}>
            {products.map((product) => (
              <View key={product.id} style={styles.iosCard}>
                <View style={styles.iosCardContent}>
                  <Text style={styles.productEmoji}>{product.image}</Text>
                  <Text style={styles.iosProductName}>{product.name}</Text>
                  <Text style={styles.iosProductPrice}>${product.price}</Text>
                  <Text style={styles.iosProductDesc} numberOfLines={2}>
                    {product.description}
                  </Text>
                  <View style={styles.iosStockBadge}>
                    <Text style={styles.iosStockText}>
                      📦 Stock: {product.stock}
                    </Text>
                  </View>
                </View>
                <IOSButton
                  inverted
                  rounded
                  onPress={() => addToCart(product, 'hig')}
                  style={styles.iosAddButton}
                >
                  Agregar al Carrito
                </IOSButton>
              </View>
            ))}
          </View>
          
          <View style={styles.iosDivider} />
          
          {renderComparisonSection()}
          {renderDesignButton()}
        </ScrollView>
      </View>
    </IOSThemeProvider>
  );
  
  const renderComparisonSection = () => (
    <View style={[styles.comparisonBox, isMaterial ? styles.materialBox : styles.iosBox]}>
      <Text style={styles.comparisonTitle}>
        🎨 {isMaterial ? 'Material Design (React Native Paper)' : 'HIG (React Native iOS Kit)'}
      </Text>
      
      <View style={styles.featuresList}>
        <Text style={styles.featureTitle}>Componentes utilizados:</Text>
        {isMaterial ? (
          <>
            <Text style={styles.featureItem}>• Card con modo "elevated"</Text>
            <Text style={styles.featureItem}>• Button con variantes (contained, outlined)</Text>
            <Text style={styles.featureItem}>• Appbar con acciones</Text>
            <Text style={styles.featureItem}>• Badge para contador</Text>
            <Text style={styles.featureItem}>• Chip para información</Text>
            <Text style={styles.featureItem}>• Divider para separadores</Text>
          </>
        ) : (
          <>
            <Text style={styles.featureItem}>• NavigationBar con botones</Text>
            <Text style={styles.featureItem}>• Button con variantes (inverted, rounded)</Text>
            <Text style={styles.featureItem}>• Cards con bordes redondeados</Text>
            <Text style={styles.featureItem}>• Badges personalizados</Text>
            <Text style={styles.featureItem}>• Separadores sutiles</Text>
            <Text style={styles.featureItem}>• Tipografía SF Pro Display</Text>
          </>
        )}
      </View>
      
      <View style={styles.tableContainer}>
        <Text style={styles.tableTitle}>📊 Comparación de Propiedades</Text>
        <View style={styles.tableRow}>
          <Text style={styles.tableHeader}>Propiedad</Text>
          <Text style={styles.tableHeader}>Material</Text>
          <Text style={styles.tableHeader}>HIG</Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableCell}>Border Radius</Text>
          <Text style={styles.tableCell}>4-8px</Text>
          <Text style={styles.tableCell}>10-12px</Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableCell}>Elevación</Text>
          <Text style={styles.tableCell}>Sombras</Text>
          <Text style={styles.tableCell}>Bordes</Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableCell}>Botones</Text>
          <Text style={styles.tableCell}>Ripple</Text>
          <Text style={styles.tableCell}>Fade</Text>
        </View>
        <View style={styles.tableRow}>
          <Text style={styles.tableCell}>Tipografía</Text>
          <Text style={styles.tableCell}>Roboto</Text>
          <Text style={styles.tableCell}>SF Pro</Text>
        </View>
      </View>
    </View>
  );
  
  const renderDesignButton = () => (
    <View style={styles.switchButtonContainer}>
      {isMaterial ? (
        <Button 
          mode="outlined" 
          icon="palette"
          onPress={toggleDesign}
          style={styles.switchButton}
        >
          Cambiar a iOS (HIG)
        </Button>
      ) : (
        <IOSButton
          rounded
          onPress={toggleDesign}
          style={styles.switchButton}
        >
          🎨 Cambiar a Material Design
        </IOSButton>
      )}
    </View>
  );
  
  return isMaterial ? renderMaterial() : renderHIG();
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  iosBackground: {
    backgroundColor: '#F2F2F7',
  },
  content: {
    flex: 1,
  },
  materialBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  productsContainer: {
    padding: 16,
  },
  
  // Material Design Cards
  materialCard: {
    marginBottom: 16,
  },
  productEmoji: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 8,
  },
  materialProductName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  materialProductPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200EE',
    marginBottom: 8,
  },
  materialProductDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  stockChip: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  
  // iOS Cards
  iosCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#C6C6C8',
  },
  iosCardContent: {
    marginBottom: 12,
  },
  iosProductName: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 4,
    color: '#000',
  },
  iosProductPrice: {
    fontSize: 22,
    fontWeight: '700',
    color: '#8E8E93',
    marginBottom: 8,
  },
  iosProductDesc: {
    fontSize: 15,
    color: '#8E8E93',
    marginBottom: 8,
    lineHeight: 20,
  },
  iosStockBadge: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  iosStockText: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '500',
  },
  iosAddButton: {
    marginTop: 8,
  },
  
  // Dividers
  divider: {
    marginVertical: 16,
  },
  iosDivider: {
    height: 1,
    backgroundColor: '#C6C6C8',
    marginVertical: 16,
    marginHorizontal: 16,
  },
  
  // Comparison Section
  comparisonBox: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  materialBox: {
    backgroundColor: '#F5F5F5',
  },
  iosBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C6C6C8',
  },
  comparisonTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    color: '#000',
  },
  featuresList: {
    marginBottom: 20,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#000',
  },
  featureItem: {
    fontSize: 14,
    lineHeight: 22,
    color: '#666',
  },
  
  // Table
  tableContainer: {
    marginTop: 12,
  },
  tableTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#000',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tableHeader: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#000',
  },
  tableCell: {
    flex: 1,
    fontSize: 13,
    color: '#666',
  },
  
  // Switch Button
  switchButtonContainer: {
    padding: 16,
    marginBottom: 20,
  },
  switchButton: {
    marginTop: 8,
  },
});