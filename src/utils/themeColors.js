// Design System - Color Variables
// Centralized color management for themes and components

// Base Color Palette
export const COLORS = {
  // Timer Colors (consistent across themes)
  TIMER_GREEN: '#4CAF50', // Progress > 50%
  TIMER_ORANGE: '#FF9800', // Progress > 25%
  TIMER_RED: '#F44336', // Progress <= 25%

  // Light theme specific timer colors (optimized for white/light contrast)
  LIGHT_TIMER_GREEN: '#16a34a',
  LIGHT_TIMER_ORANGE: '#d97706',
  LIGHT_TIMER_RED: '#dc2626',

  // Dark Theme Colors
  DARK: {
    PRIMARY: '#ffffff', // Main text
    SECONDARY: '#e0e0e0', // Secondary text
    ACCENT: '#4ade80', // Green accents
    BACKGROUND: '#0f0f23', // Main background
    GLASS_BG: 'rgba(0, 0, 0, 0.25)',
    GLASS_BORDER: 'rgba(255, 255, 255, 0.1)',
    TEXT_SHADOW: '0 1px 3px rgba(0, 0, 0, 0.8)',
    DIAL_TRACK: 'rgba(255, 255, 255, 0.1)',
  },

  // Light Theme Colors (WCAG 2.1 AA/AAA compliant)
  LIGHT: {
    PRIMARY: '#0f172a', // Slate 900 (High contrast)
    SECONDARY: '#475569', // Slate 600
    ACCENT: '#15803d', // Emerald 700
    BACKGROUND: '#f8fafc', // Clean crisp light background
    GLASS_BG: '#ffffff',
    GLASS_BORDER: 'rgba(15, 23, 42, 0.12)',
    TEXT_SHADOW: 'none',
    DIAL_TRACK: 'rgba(15, 23, 42, 0.1)',
  },
};

// Helper function to get theme-appropriate colors
export const getThemeColors = (theme) => {
  return theme === 'light' ? COLORS.LIGHT : COLORS.DARK;
};

// Timer progress color function with theme awareness for optimal contrast
export const getTimerProgressColor = (progress, theme = 'dark') => {
  if (theme === 'light') {
    if (progress > 0.5) return COLORS.LIGHT_TIMER_GREEN;
    if (progress > 0.25) return COLORS.LIGHT_TIMER_ORANGE;
    return COLORS.LIGHT_TIMER_RED;
  }
  if (progress > 0.5) return COLORS.TIMER_GREEN;
  if (progress > 0.25) return COLORS.TIMER_ORANGE;
  return COLORS.TIMER_RED;
};
