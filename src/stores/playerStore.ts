import { create } from 'zustand';
import { PlaybackState } from '../types/audio';
import { audioPlayerService } from '../services/audio/AudioPlayerService';

interface PlayerStore extends PlaybackState {
  // Actions
  play: (recordingId: string, filePath: string, startPosition?: number) => Promise<void>;
  pause: () => Promise<void>;
  resume: () => Promise<void>;
  stop: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
  skipForward: (seconds?: number) => Promise<void>;
  skipBackward: (seconds?: number) => Promise<void>;
  setSpeed: (speed: number) => Promise<void>;
  updateState: (state: PlaybackState) => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  speed: 1.0,
  currentRecordingId: null,

  play: async (recordingId: string, filePath: string, startPosition: number = 0) => {
    await audioPlayerService.startPlayback(recordingId, filePath, startPosition);
  },

  pause: async () => {
    await audioPlayerService.pause();
  },

  resume: async () => {
    await audioPlayerService.resume();
  },

  stop: async () => {
    await audioPlayerService.stop();
  },

  seekTo: async (position: number) => {
    await audioPlayerService.seekTo(position);
  },

  skipForward: async (seconds: number = 15) => {
    await audioPlayerService.skipForward(seconds);
  },

  skipBackward: async (seconds: number = 15) => {
    await audioPlayerService.skipBackward(seconds);
  },

  setSpeed: async (speed: number) => {
    await audioPlayerService.setSpeed(speed);
  },

  updateState: (state: PlaybackState) => {
    set(state);
  },
}));

// Subscribe to audio player service updates
audioPlayerService.subscribe('store', state => {
  usePlayerStore.getState().updateState(state);
});
