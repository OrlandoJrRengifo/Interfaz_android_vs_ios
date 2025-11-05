// src/screens/LoginScreen.js
import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import { TextInput, Button, Title, HelperText } from 'react-native-paper';
import { ThemeProvider as IOSThemeProvider, TextField, Button as IOSButton } from 'react-native-ios-kit';
import { useTheme } from '../context/ThemeContext';
import { higTheme } from '../theme/higTheme';

export const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { activeDesign, isMaterial, designSystem, setDesign } = useTheme();
  
  const handleLogin = () => {
    if (email && password) {
      navigation.navigate('Home');
    } else {
      Alert.alert(
        isMaterial ? 'Error de validación' : 'Error',
        'Por favor completa todos los campos'
      );
    }
  };
  
  // Render Material Design
  const renderMaterial = () => (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Title style={styles.appTitle}>🛒 TechStore</Title>
      </View>
      
      <View style={styles.formContainer}>
        <Title style={styles.loginTitle}>Iniciar Sesión</Title>
        
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          left={<TextInput.Icon icon="email" />}
        />
        
        <TextInput
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          mode="outlined"
          secureTextEntry
          style={styles.input}
          left={<TextInput.Icon icon="lock" />}
        />
        
        <Button 
          mode="contained" 
          onPress={handleLogin}
          style={styles.materialButton}
          contentStyle={styles.materialButtonContent}
        >
          Iniciar Sesión
        </Button>
        
        <Button 
          mode="outlined" 
          onPress={() => {}}
          style={styles.materialButton}
        >
          Registrarse
        </Button>
      </View>
      
      {renderDesignSwitcher()}
      {renderDesignInfo()}
    </ScrollView>
  );
  
  // Render iOS HIG
  const renderHIG = () => (
    <IOSThemeProvider theme={higTheme}>
      <ScrollView style={[styles.container, styles.iosBackground]} contentContainerStyle={styles.content}>
        <View style={styles.iosHeader}>
          <Text style={styles.iosAppTitle}>🛒 TechStore</Text>
        </View>
        
        <View style={styles.formContainer}>
          <Text style={styles.iosLoginTitle}>Iniciar sesión</Text>
          
          <View style={styles.iosInputContainer}>
            <TextField
              placeholder="Email"
              value={email}
              onValueChange={setEmail}
              style={styles.iosInput}
            />
          </View>
          
          <View style={styles.iosInputContainer}>
            <TextField
              placeholder="Contraseña"
              value={password}
              onValueChange={setPassword}
              secureTextEntry
              style={styles.iosInput}
            />
          </View>
          
          <IOSButton
            rounded
            inverted
            onPress={handleLogin}
            style={styles.iosButton}
          >
            Iniciar sesión
          </IOSButton>
          
          <IOSButton
            rounded
            onPress={() => {}}
            style={styles.iosButton}
          >
            Registrarse
          </IOSButton>
        </View>
        
        {renderDesignSwitcher()}
        {renderDesignInfo()}
      </ScrollView>
    </IOSThemeProvider>
  );
  
  const renderDesignSwitcher = () => (
    <View style={styles.designSwitcher}>
      <Text style={styles.switcherLabel}>
        Diseño Actual: {isMaterial ? 'Material Design (Paper)' : 'HIG (iOS Kit)'}
      </Text>
      <View style={styles.switcherButtons}>
        <TouchableOpacity
          style={[
            styles.switcherButton,
            designSystem === 'material' && styles.switcherButtonActive,
          ]}
          onPress={() => setDesign('material')}
        >
          <Text style={[
            styles.switcherButtonText,
            designSystem === 'material' && styles.switcherButtonTextActive,
          ]}>
            Material
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.switcherButton,
            designSystem === 'hig' && styles.switcherButtonActive,
          ]}
          onPress={() => setDesign('hig')}
        >
          <Text style={[
            styles.switcherButtonText,
            designSystem === 'hig' && styles.switcherButtonTextActive,
          ]}>
            HIG
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.switcherButton,
            designSystem === null && styles.switcherButtonActive,
          ]}
          onPress={() => setDesign(null)}
        >
          <Text style={[
            styles.switcherButtonText,
            designSystem === null && styles.switcherButtonTextActive,
          ]}>
            Auto
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  
  const renderDesignInfo = () => (
    <View style={styles.infoBox}>
      <Text style={styles.infoTitle}>
        📚 Librería: {isMaterial ? 'React Native Paper' : 'React Native iOS Kit'}
      </Text>
      <Text style={styles.infoText}>
        {isMaterial 
          ? '• Componentes Material Design 3.0\n• Elevación y sombras\n• Colores vibrantes\n• Ripple effects nativos\n• Iconos Material Design'
          : '• Componentes iOS nativos\n• Diseño minimalista\n• Colores del sistema iOS\n• Animaciones suaves\n• Seguimiento estricto de HIG'
        }
      </Text>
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
    padding: 20,
  },
  header: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  iosHeader: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6200EE',
  },
  iosAppTitle: {
    fontSize: 34,
    fontWeight: '700',
    color: '#007AFF',
  },
  formContainer: {
    marginTop: 20,
  },
  loginTitle: {
    fontSize: 28,
    marginBottom: 24,
    fontWeight: '500',
  },
  iosLoginTitle: {
    fontSize: 28,
    marginBottom: 24,
    fontWeight: '600',
    color: '#000000',
  },
  input: {
    marginBottom: 16,
  },
  iosInputContainer: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  iosInput: {
    fontSize: 17,
    padding: 12,
  },
  materialButton: {
    marginTop: 8,
  },
  materialButtonContent: {
    paddingVertical: 6,
  },
  iosButton: {
    marginTop: 12,
    borderRadius: 10,
  },
  designSwitcher: {
    marginTop: 30,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  switcherLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  switcherButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  switcherButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#CCC',
    backgroundColor: '#FFFFFF',
  },
  switcherButtonActive: {
    backgroundColor: '#6200EE',
    borderColor: '#6200EE',
  },
  switcherButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  switcherButtonTextActive: {
    color: '#FFFFFF',
  },
  infoBox: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#1B5E20',
  },
});