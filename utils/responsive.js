import { Dimensions, Platform, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Basé sur l'iPhone 11 (414x896) comme référence
const scale = SCREEN_WIDTH / 414;

export function normalize(size) {
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
}

export const isSmallDevice = SCREEN_WIDTH < 375;
export const isMediumDevice = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414;
export const isLargeDevice = SCREEN_WIDTH >= 414;
export const isTablet = SCREEN_WIDTH >= 768;

export const responsive = {
  // Taille de police responsive
  fontSize: {
    tiny: normalize(10),
    small: normalize(12),
    medium: normalize(14),
    regular: normalize(16),
    large: normalize(18),
    xlarge: normalize(20),
    xxlarge: normalize(24),
    xxxlarge: normalize(32),
  },
  
  // Espacements responsive
  spacing: {
    xs: normalize(4),
    sm: normalize(8),
    md: normalize(16),
    lg: normalize(24),
    xl: normalize(32),
    xxl: normalize(48),
  },
  
  // Tailles d'éléments
  sizes: {
    icon: {
      small: normalize(20),
      medium: normalize(24),
      large: normalize(32),
      xlarge: normalize(40),
    },
    button: {
      height: {
        small: normalize(36),
        medium: normalize(44),
        large: normalize(52),
      },
      width: {
        small: normalize(100),
        medium: normalize(150),
        large: normalize(200),
      }
    },
    card: {
      borderRadius: normalize(15),
      padding: normalize(16),
    }
  },
  
  // Breakpoints
  breakpoints: {
    phone: 375,
    tablet: 768,
    largeTablet: 1024,
  },
  
  // Fonctions utilitaires
  widthPercentage: (percentage) => (SCREEN_WIDTH * percentage) / 100,
  heightPercentage: (percentage) => (SCREEN_HEIGHT * percentage) / 100,
  
  // Dimensions actuelles
  screen: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
};

export default responsive;