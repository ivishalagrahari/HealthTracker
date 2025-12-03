export const colors = {
  // Primary Navy Blue palette
  primary: '#1E3A5F',
  primaryDark: '#152A45',
  primaryLight: '#2E5A8F',
  
  // Accent colors
  accent: '#4CAF50', // Green for health/success
  accentLight: '#81C784',
  gold: '#F2B43B',
  
  // Backgrounds - Navy gradient
  backgroundStart: '#0A1628',
  backgroundMid: '#122640',
  backgroundEnd: '#0A1628',
  
  // Surface colors
  surface: '#1A3050',
  surfaceLight: '#243B5C',
  
  // Text colors
  textPrimary: '#FFFFFF',
  textSecondary: '#B8C9DC',
  textTertiary: '#7A8FA6',
  
  // Status colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  
  // Card styling
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  cardBackground: 'rgba(30, 58, 95, 0.5)',
  
  // Exercise category colors
  kegel: {
    bg: 'rgba(156, 39, 176, 0.2)',
    text: '#CE93D8',
    dot: '#9C27B0',
  },
  breathing: {
    bg: 'rgba(33, 150, 243, 0.2)',
    text: '#90CAF9',
    dot: '#2196F3',
  },
  yoga: {
    bg: 'rgba(76, 175, 80, 0.2)',
    text: '#A5D6A7',
    dot: '#4CAF50',
  },
  nutrition: {
    bg: 'rgba(255, 152, 0, 0.2)',
    text: '#FFCC80',
    dot: '#FF9800',
  },
  technique: {
    bg: 'rgba(244, 67, 54, 0.2)',
    text: '#EF9A9A',
    dot: '#F44336',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};
