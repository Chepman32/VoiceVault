import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({
  id: 'voicevault-storage',
  encryptionKey: 'voicevault-encryption-key-v1',
});

// Keys structure
export const MMKV_KEYS = {
  // Settings
  AUDIO_QUALITY: 'settings.audioQuality',
  AUDIO_FORMAT: 'settings.audioFormat',
  IS_STEREO: 'settings.isStereo',
  SILENCE_DETECTION: 'settings.silenceDetection',
  SILENCE_THRESHOLD: 'settings.silenceThreshold',
  DEFAULT_FOLDER: 'settings.defaultFolder',
  RESUME_PLAYBACK: 'settings.resumePlayback',
  SKIP_INTERVAL: 'settings.skipInterval',
  SHAKE_TO_UNDO: 'settings.shakeToUndo',
  AUTO_NAMING_PATTERN: 'settings.autoNamingPattern',
  AUTO_DELETE_DAYS: 'settings.autoDeleteDays',
  THEME: 'settings.theme',
  HAPTIC_ENABLED: 'settings.hapticEnabled',
  HAPTIC_INTENSITY: 'settings.hapticIntensity',

  // User state
  HAS_COMPLETED_ONBOARDING: 'user.hasCompletedOnboarding',
  LAST_RECORDING_FOLDER: 'user.lastRecordingFolder',
  PLAYBACK_SPEED: 'user.playbackSpeed',

  // Premium
  IS_PREMIUM: 'premium.isPremium',
  SUBSCRIPTION_EXPIRY: 'premium.subscriptionExpiry',

  // Feature discovery
  HAS_SEEN_SWIPE_HINT: 'hints.hasSeenSwipeHint',
  HAS_SEEN_LONGPRESS_HINT: 'hints.hasSeenLongpressHint',
  HAS_SEEN_FAB_HINT: 'hints.hasSeenFabHint',

  // Cache
  WAVEFORM_CACHE_SIZE: 'cache.waveformSize',
  LAST_CACHE_CLEANUP: 'cache.lastCleanup',
} as const;

// Type-safe getters/setters
export class StorageService {
  static setAudioQuality(quality: 'low' | 'standard' | 'high' | 'lossless') {
    storage.set(MMKV_KEYS.AUDIO_QUALITY, quality);
  }

  static getAudioQuality(): 'low' | 'standard' | 'high' | 'lossless' {
    return (storage.getString(MMKV_KEYS.AUDIO_QUALITY) as any) || 'standard';
  }

  static setAudioFormat(format: 'm4a' | 'wav' | 'mp3') {
    storage.set(MMKV_KEYS.AUDIO_FORMAT, format);
  }

  static getAudioFormat(): 'm4a' | 'wav' | 'mp3' {
    return (storage.getString(MMKV_KEYS.AUDIO_FORMAT) as any) || 'm4a';
  }

  static setIsStereo(isStereo: boolean) {
    storage.set(MMKV_KEYS.IS_STEREO, isStereo);
  }

  static getIsStereo(): boolean {
    return storage.getBoolean(MMKV_KEYS.IS_STEREO) || false;
  }

  static setIsPremium(isPremium: boolean) {
    storage.set(MMKV_KEYS.IS_PREMIUM, isPremium);
  }

  static getIsPremium(): boolean {
    return storage.getBoolean(MMKV_KEYS.IS_PREMIUM) || false;
  }

  static setHasCompletedOnboarding(completed: boolean) {
    storage.set(MMKV_KEYS.HAS_COMPLETED_ONBOARDING, completed);
  }

  static getHasCompletedOnboarding(): boolean {
    return storage.getBoolean(MMKV_KEYS.HAS_COMPLETED_ONBOARDING) || false;
  }

  static setPlaybackSpeed(speed: number) {
    storage.set(MMKV_KEYS.PLAYBACK_SPEED, speed);
  }

  static getPlaybackSpeed(): number {
    return storage.getNumber(MMKV_KEYS.PLAYBACK_SPEED) || 1.0;
  }

  static setTheme(theme: 'light' | 'dark' | 'auto') {
    storage.set(MMKV_KEYS.THEME, theme);
  }

  static getTheme(): 'light' | 'dark' | 'auto' {
    return (storage.getString(MMKV_KEYS.THEME) as any) || 'auto';
  }

  static setHapticEnabled(enabled: boolean) {
    storage.set(MMKV_KEYS.HAPTIC_ENABLED, enabled);
  }

  static getHapticEnabled(): boolean {
    return storage.getBoolean(MMKV_KEYS.HAPTIC_ENABLED) ?? true;
  }

  static set(key: string, value: string | number | boolean) {
    storage.set(key, value);
  }

  static get(key: string): string | number | boolean | undefined {
    if (storage.contains(key)) {
      const type = typeof storage.getString(key);
      if (type === 'string') return storage.getString(key);
      if (type === 'number') return storage.getNumber(key);
      if (type === 'boolean') return storage.getBoolean(key);
    }
    return undefined;
  }

  static delete(key: string) {
    storage.delete(key);
  }

  static clearAll() {
    storage.clearAll();
  }
}
