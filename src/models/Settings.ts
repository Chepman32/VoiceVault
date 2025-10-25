export interface AudioSettings {
  quality: 'low' | 'standard' | 'high' | 'lossless';
  format: 'm4a' | 'wav' | 'mp3';
  isStereo: boolean;
  silenceDetection: boolean;
  silenceThreshold: number;
}

export interface PlaybackSettings {
  resumePlayback: boolean;
  skipInterval: number; // in seconds
  defaultSpeed: number;
}

export interface AppSettings {
  defaultFolder: string | null;
  shakeToUndo: boolean;
  autoNamingPattern: string;
  autoDeleteDays: number | null;
  theme: 'light' | 'dark' | 'auto';
  hapticEnabled: boolean;
  hapticIntensity: 'light' | 'medium' | 'heavy';
}

export interface Settings {
  audio: AudioSettings;
  playback: PlaybackSettings;
  app: AppSettings;
}
