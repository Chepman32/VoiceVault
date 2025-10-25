export const colors = {
  // Primary brand colors
  primary: '#00D9FF', // Vibrant cyan
  primaryDark: '#00A8CC',
  primaryLight: '#66E5FF',

  // Secondary colors
  secondary: '#FF006E', // Hot pink
  secondaryDark: '#CC0058',
  secondaryLight: '#FF3385',

  // Accent colors
  accent: '#FFB74D', // Warm orange
  accentDark: '#F57C00',
  accentLight: '#FFD54F',

  // Neutral colors - Light mode
  background: '#FFFFFF',
  surface: '#F5F5F5',
  card: '#FFFFFF',

  // Neutral colors - Dark mode
  backgroundDark: '#000000',
  surfaceDark: '#1C1C1E',
  cardDark: '#2C2C2E',

  // Text colors - Light mode
  text: '#000000',
  textSecondary: '#666666',
  textTertiary: '#999999',

  // Text colors - Dark mode
  textDark: '#FFFFFF',
  textSecondaryDark: '#ABABAB',
  textTertiaryDark: '#6B6B6B',

  // Status colors
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',

  // Recording indicator
  recording: '#FF3B30',
  recordingPulse: 'rgba(255, 59, 48, 0.3)',

  // Waveform colors
  waveformActive: '#00D9FF',
  waveformInactive: '#E0E0E0',
  waveformProgress: '#FF006E',

  // Folder colors
  folderBlue: '#2196F3',
  folderGreen: '#4CAF50',
  folderPurple: '#9C27B0',
  folderOrange: '#FF9800',
  folderRed: '#F44336',
  folderTeal: '#009688',
  folderPink: '#E91E63',
  folderIndigo: '#3F51B5',

  // Overlay colors
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  overlayDark: 'rgba(0, 0, 0, 0.7)',

  // Border colors
  border: '#E0E0E0',
  borderDark: '#3C3C3E',

  // Interactive states
  ripple: 'rgba(0, 217, 255, 0.2)',
  pressed: 'rgba(0, 0, 0, 0.1)',
  pressedDark: 'rgba(255, 255, 255, 0.1)',

  // Gradient colors
  gradientStart: '#00D9FF',
  gradientEnd: '#FF006E',

  // Transparent
  transparent: 'transparent',
};

export type ColorKey = keyof typeof colors;
