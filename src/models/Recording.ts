export interface Recording {
  id: string;
  title: string;
  filename: string;
  duration: number; // in seconds
  fileSize: number; // in bytes
  createdAt: Date;
  updatedAt: Date;
  folderId: string | null;
  isFavorite: boolean;
  qualityPreset: 'low' | 'standard' | 'high' | 'lossless';
  sampleRate: number;
  format: 'm4a' | 'wav' | 'mp3';
  waveformData: number[] | null;
  playbackPosition: number; // in seconds
  playCount: number;
  lastPlayedAt: Date | null;
  tags?: string[];
}

export interface RecordingInput {
  title: string;
  filename: string;
  duration: number;
  fileSize: number;
  folderId?: string;
  qualityPreset: 'low' | 'standard' | 'high' | 'lossless';
  sampleRate: number;
  format: 'm4a' | 'wav' | 'mp3';
}

export interface RecordingStats {
  totalCount: number;
  totalDuration: number; // in seconds
  totalSize: number; // in bytes
}
