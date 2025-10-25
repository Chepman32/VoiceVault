import { create } from 'zustand';
import { Settings } from '../models/Settings';
import { StorageService } from '../services/storage/MMKVStorage';

interface SettingsStore extends Settings {
  // Actions
  setAudioQuality: (quality: 'low' | 'standard' | 'high' | 'lossless') => void;
  setAudioFormat: (format: 'm4a' | 'wav' | 'mp3') => void;
  setIsStereo: (isStereo: boolean) => void;
  setSilenceDetection: (enabled: boolean) => void;
  setResumePlayback: (enabled: boolean) => void;
  setSkipInterval: (seconds: number) => void;
  setDefaultSpeed: (speed: number) => void;
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
  setHapticEnabled: (enabled: boolean) => void;
  setHapticIntensity: (intensity: 'light' | 'medium' | 'heavy') => void;
  loadSettings: () => void;
}

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  audio: {
    quality: 'standard',
    format: 'm4a',
    isStereo: false,
    silenceDetection: false,
    silenceThreshold: -30,
  },
  playback: {
    resumePlayback: true,
    skipInterval: 15,
    defaultSpeed: 1.0,
  },
  app: {
    defaultFolder: null,
    shakeToUndo: true,
    autoNamingPattern: 'recording_{datetime}',
    autoDeleteDays: null,
    theme: 'auto',
    hapticEnabled: true,
    hapticIntensity: 'medium',
  },

  setAudioQuality: quality => {
    set(state => ({
      audio: { ...state.audio, quality },
    }));
    StorageService.setAudioQuality(quality);
  },

  setAudioFormat: format => {
    set(state => ({
      audio: { ...state.audio, format },
    }));
    StorageService.setAudioFormat(format);
  },

  setIsStereo: isStereo => {
    set(state => ({
      audio: { ...state.audio, isStereo },
    }));
    StorageService.setIsStereo(isStereo);
  },

  setSilenceDetection: enabled => {
    set(state => ({
      audio: { ...state.audio, silenceDetection: enabled },
    }));
  },

  setResumePlayback: enabled => {
    set(state => ({
      playback: { ...state.playback, resumePlayback: enabled },
    }));
  },

  setSkipInterval: seconds => {
    set(state => ({
      playback: { ...state.playback, skipInterval: seconds },
    }));
  },

  setDefaultSpeed: speed => {
    set(state => ({
      playback: { ...state.playback, defaultSpeed: speed },
    }));
    StorageService.setPlaybackSpeed(speed);
  },

  setTheme: theme => {
    set(state => ({
      app: { ...state.app, theme },
    }));
    StorageService.setTheme(theme);
  },

  setHapticEnabled: enabled => {
    set(state => ({
      app: { ...state.app, hapticEnabled: enabled },
    }));
    StorageService.setHapticEnabled(enabled);
  },

  setHapticIntensity: intensity => {
    set(state => ({
      app: { ...state.app, hapticIntensity: intensity },
    }));
  },

  loadSettings: () => {
    set({
      audio: {
        quality: StorageService.getAudioQuality(),
        format: StorageService.getAudioFormat(),
        isStereo: StorageService.getIsStereo(),
        silenceDetection: false,
        silenceThreshold: -30,
      },
      playback: {
        resumePlayback: true,
        skipInterval: 15,
        defaultSpeed: StorageService.getPlaybackSpeed(),
      },
      app: {
        defaultFolder: null,
        shakeToUndo: true,
        autoNamingPattern: 'recording_{datetime}',
        autoDeleteDays: null,
        theme: StorageService.getTheme(),
        hapticEnabled: StorageService.getHapticEnabled(),
        hapticIntensity: 'medium',
      },
    });
  },
}));
