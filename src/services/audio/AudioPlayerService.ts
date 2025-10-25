import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import { Platform } from 'react-native';
import { PlaybackState } from '../../types/audio';

const audioRecorderPlayer = new AudioRecorderPlayer();

class AudioPlayerService {
  private isPlaying = false;
  private currentRecordingId: string | null = null;
  private currentFilePath: string | null = null;
  private currentSpeed = 1.0;
  private duration = 0;
  private currentTime = 0;
  private listeners: Map<string, (state: PlaybackState) => void> = new Map();

  async startPlayback(
    recordingId: string,
    filePath: string,
    startPosition: number = 0
  ): Promise<void> {
    // Stop any current playback
    if (this.isPlaying) {
      await this.stop();
    }

    this.currentRecordingId = recordingId;
    this.currentFilePath = filePath;

    await audioRecorderPlayer.startPlayer(filePath);

    if (startPosition > 0) {
      await audioRecorderPlayer.seekToPlayer(startPosition * 1000); // Convert to ms
    }

    // Set playback speed
    await this.setSpeed(this.currentSpeed);

    this.isPlaying = true;

    // Listen to playback updates
    audioRecorderPlayer.addPlayBackListener(e => {
      if (e.currentPosition && e.duration) {
        this.duration = e.duration / 1000; // Convert to seconds
        this.currentTime = e.currentPosition / 1000;

        this.notifyListeners();
      }

      // Auto-stop at end
      if (e.currentPosition >= e.duration) {
        this.stop();
      }
    });

    this.notifyListeners();
  }

  async pause(): Promise<void> {
    if (!this.isPlaying) return;

    await audioRecorderPlayer.pausePlayer();
    this.isPlaying = false;
    this.notifyListeners();
  }

  async resume(): Promise<void> {
    if (this.isPlaying) return;

    await audioRecorderPlayer.resumePlayer();
    this.isPlaying = true;
    this.notifyListeners();
  }

  async stop(): Promise<void> {
    await audioRecorderPlayer.stopPlayer();
    audioRecorderPlayer.removePlayBackListener();

    this.isPlaying = false;
    this.currentRecordingId = null;
    this.currentFilePath = null;

    this.notifyListeners();
  }

  async seekTo(position: number): Promise<void> {
    if (!this.currentFilePath) return;
    await audioRecorderPlayer.seekToPlayer(position * 1000); // Convert to ms
    this.currentTime = position;
    this.notifyListeners();
  }

  async skipForward(seconds: number = 15): Promise<void> {
    const state = this.getCurrentState();
    const newPosition = Math.min(state.currentTime + seconds, state.duration);
    await this.seekTo(newPosition);
  }

  async skipBackward(seconds: number = 15): Promise<void> {
    const state = this.getCurrentState();
    const newPosition = Math.max(state.currentTime - seconds, 0);
    await this.seekTo(newPosition);
  }

  async setSpeed(speed: number): Promise<void> {
    this.currentSpeed = speed;

    if (Platform.OS === 'ios') {
      await audioRecorderPlayer.setVolume(1.0);
      // Note: For production, implement native module for accurate speed control
    }

    this.notifyListeners();
  }

  getCurrentState(): PlaybackState {
    return {
      isPlaying: this.isPlaying,
      currentTime: this.currentTime,
      duration: this.duration,
      speed: this.currentSpeed,
      currentRecordingId: this.currentRecordingId,
    };
  }

  subscribe(id: string, callback: (state: PlaybackState) => void) {
    this.listeners.set(id, callback);
    callback(this.getCurrentState()); // Initial state
    return () => this.listeners.delete(id);
  }

  private notifyListeners() {
    const currentState = this.getCurrentState();
    this.listeners.forEach(callback => callback(currentState));
  }
}

export const audioPlayerService = new AudioPlayerService();
