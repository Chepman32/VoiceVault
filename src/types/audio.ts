export interface RecordingConfig {
  quality: 'low' | 'standard' | 'high' | 'lossless';
  format: 'm4a' | 'wav' | 'mp3';
  isStereo: boolean;
  sampleRate: number;
  silenceDetection: boolean;
  silenceThreshold: number;
}

export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  currentAmplitude: number;
  filePath: string | null;
}

export interface PlaybackState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  speed: number;
  currentRecordingId: string | null;
}

export interface WaveformData {
  samples: number[]; // Normalized 0-1 amplitude values
  sampleRate: number;
  duration: number;
}

export interface RecordingResult {
  filePath: string;
  fileName: string;
  duration: number;
  fileSize: number;
  format: 'm4a' | 'wav' | 'mp3';
  sampleRate: number;
}
