export const AUDIO_QUALITY_PRESETS = {
  low: {
    sampleRate: 8000,
    bitRate: 32000,
    format: 'm4a' as const,
  },
  standard: {
    sampleRate: 44100,
    bitRate: 128000,
    format: 'm4a' as const,
  },
  high: {
    sampleRate: 48000,
    bitRate: 256000,
    format: 'm4a' as const,
  },
  lossless: {
    sampleRate: 96000,
    bitRate: 1411000,
    format: 'wav' as const,
  },
};

export const FOLDER_ICONS = [
  'mic',
  'music',
  'briefcase',
  'heart',
  'star',
  'folder',
  'bookmark',
  'book',
  'home',
  'school',
];

export const FOLDER_COLORS = [
  '#2196F3',
  '#4CAF50',
  '#9C27B0',
  '#FF9800',
  '#F44336',
  '#009688',
  '#E91E63',
  '#3F51B5',
];

export const PLAYBACK_SPEEDS = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

export const SKIP_INTERVALS = [5, 10, 15, 30, 60]; // seconds

export const AUTO_DELETE_OPTIONS = [
  { label: 'Never', value: null },
  { label: 'After 7 days', value: 7 },
  { label: 'After 30 days', value: 30 },
  { label: 'After 90 days', value: 90 },
];

export const AUTO_NAMING_PATTERNS = [
  { label: 'Recording + Date/Time', value: 'recording_{datetime}' },
  { label: 'Date/Time', value: '{datetime}' },
  { label: 'Recording + Number', value: 'recording_{number}' },
  { label: 'Custom', value: 'custom' },
];

export const MAX_RECORDING_DURATION = 3600 * 4; // 4 hours in seconds
export const MAX_FREE_RECORDINGS = 50;
export const MAX_FREE_STORAGE_MB = 500;

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

export const HAPTIC_PATTERNS = {
  light: 'impactLight',
  medium: 'impactMedium',
  heavy: 'impactHeavy',
  success: 'notificationSuccess',
  warning: 'notificationWarning',
  error: 'notificationError',
} as const;

export const WAVEFORM_SAMPLES = 100; // Number of samples for waveform visualization

export const APP_VERSION = '1.0.0';
export const TERMS_URL = 'https://voicevault.app/terms';
export const PRIVACY_URL = 'https://voicevault.app/privacy';
export const SUPPORT_EMAIL = 'support@voicevault.app';
