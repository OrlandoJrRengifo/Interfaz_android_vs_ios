# 🎨 Design Comparison App - Material Design vs HIG

Aplicación de React Native + Expo que compara **Material Design** (Android) vs **Human Interface Guidelines** (iOS) utilizando librerías nativas profesionales.

## 📚 Librerías Utilizadas

- **React Native Paper** → Material Design 3.0 (Android)
- **React Native iOS Kit** → Human Interface Guidelines (iOS)

## 🚀 Instalación

```bash
# 1. Crear proyecto
npx create-expo-app@latest design-comparison
cd design-comparison

# 2. Instalar navegación
npm install @react-navigation/native @react-navigation/stack
npx expo install react-native-screens react-native-safe-area-context

# 3. Instalar Material Design
npm install react-native-paper react-native-vector-icons

# 4. Instalar iOS Design
npm install react-native-ios-kit

# 5. Ejecutar
npx expo start
```

## 📁 Estructura de Carpetas

```
design-comparison/
├── App.js
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   └── HomeScreen.js
│   ├── context/
│   │   ├── ThemeContext.js
│   │   └── CartContext.js
│   ├── theme/
│   │   ├── materialTheme.js
│   │   └── higTheme.js
│   └── data/
│       └── products.js
└── package.json
```

## 📱 Cómo Probar en Android (Sin iPhone)

### Opción 1: Expo Go (Recomendado)
```bash
npx expo start
```
- Escanea el QR con la app **Expo Go**
- Usa el **switcher en la app** para cambiar entre diseños
- Ambas interfaces funcionarán perfectamente en Android

### Opción 2: Emulador Android Studio
```bash
# Abrir Android Studio → Virtual Device Manager
# Luego ejecutar:
npx expo start --android
```

### Opción 3: Web Browser
```bash
npx expo start --web
```

## 🎯 Funcionalidades

### Material Design (React Native Paper)
- ✅ Cards con elevación
- ✅ Buttons con ripple effect
- ✅ Appbar con acciones
- ✅ TextInputs con modo outlined
- ✅ Badges y Chips
- ✅ Colores vibrantes (#6200EE)

### HIG (React Native iOS Kit)
- ✅ NavigationBar nativa
- ✅ Buttons con variantes (rounded, inverted)
- ✅ TextFields estilo iOS
- ✅ Cards con bordes sutiles
- ✅ Colores del sistema (#007AFF)
- ✅ Tipografía SF Pro Display

## 🔄 Cambiar Entre Diseños

La app incluye un **switcher** que permite cambiar entre:
- **Material**: Fuerza Material Design
- **HIG**: Fuerza iOS Design
- **Auto**: Detecta automáticamente según la plataforma

## 📊 Comparación de Componentes

| Componente | Material Design | HIG |
|------------|----------------|-----|
| Buttons | Ripple effect, elevated | Fade animation, rounded |
| Cards | Shadow elevation | Border + subtle shadow |
| Inputs | Outlined mode | Rounded corners |
| Typography | Roboto, UPPERCASE | SF Pro Display, Sentence |
| Border Radius | 4-8px | 10-12px |
| Colors | Vibrant (#6200EE) | System blue (#007AFF) |

## 🎓 Para tu Exposición

### Puntos Clave a Mencionar:

1. **Librerías Profesionales**
   - Paper → 100% Material Design oficial
   - iOS Kit → Componentes nativos de iOS

2. **Diferencias Visuales**
   - Elevación vs Bordes
   - Colores vibrantes vs sutiles
   - Tipografía y espaciado

3. **Experiencia de Usuario**
   - Ripple vs Fade effects
   - Navegación diferente
   - Patrones de interacción

4. **Código Reutilizable**
   - Context API para estado global
   - Componentes condicionales
   - Theming centralizado

## 🐛 Solución de Problemas

### Error con react-native-ios-kit
```bash
# Si hay problemas, instalar dependencias peer:
npm install react-native-vector-icons
```

### Error con iconos Material
```bash
# Agregar en app.json:
{
  "expo": {
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#FFFFFF"
      }
    }
  }
}
```

### Problemas con Paper
```bash
# Asegúrate de tener el Provider:
import { Provider as PaperProvider } from 'react-native-paper';
```

## 📸 Screenshots Recomendados

1. Login Material vs Login HIG
2. Cards Material vs Cards HIG
3. Buttons y Typography comparison
4. Tabla de comparación en pantalla

## 🎨 Personalización

### Cambiar Colores Material:
```javascript
// src/theme/materialTheme.js
primary: '#TU_COLOR',
```

### Cambiar Colores iOS:
```javascript
// src/theme/higTheme.js
primaryColor: '#TU_COLOR',
```

## ✅ Checklist para la Exposición

- [ ] Instalar todas las dependencias
- [ ] Probar ambos diseños en el emulador
- [ ] Preparar capturas de pantalla
- [ ] Documentar las diferencias clave
- [ ] Practicar el cambio entre diseños en vivo
- [ ] Explicar las librerías utilizadas

## 🔗 Recursos Útiles

- [React Native Paper Docs](https://callstack.github.io/react-native-paper/)
- [React Native iOS Kit Docs](https://github.com/callstack/react-native-ios-kit)
- [Material Design Guidelines](https://m3.material.io/)
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/)

## 👨‍💻 Autor

Proyecto creado para demostración educativa de diferencias entre Material Design y HIG.

---

**Nota**: Esta app funciona perfectamente en Android y te permite ver AMBOS diseños sin necesidad de un iPhone. El switcher te da control total sobre qué interfaz mostrar.