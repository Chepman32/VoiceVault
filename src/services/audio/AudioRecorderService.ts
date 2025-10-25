import AudioRecorderPlayer, {
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  AudioEncoderAndroidType,
  AudioSourceAndroidType,
  OutputFormatAndroidType,
} from 'react-native-audio-recorder-player';
import RNFS from 'react-native-fs';
import { Platform } from 'react-native';
import uuid from 'react-native-uuid';
import { StorageService } from '../storage/MMKVStorage';
import { RecordingConfig, RecordingState, RecordingResult } from '../../types/audio';

const audioRecorderPlayer = new AudioRecorderPlayer();

class AudioRecorderService {
  private isRecording = false;
  private isPaused = false;
  private currentFilePath: string | null = null;
  private recordingStartTime: number = 0;
  private recordingDuration: number = 0;
  private listeners: Map<string, (state: RecordingState) => void> = new Map();
  private amplitudeInterval: NodeJS.Timeout | null = null;
  private currentAmplitude: number = 0;

  async startRecording(config?: Partial<RecordingConfig>): Promise<string> {
    const fullConfig = this.buildConfig(config);
    const fileName = `recording_${uuid.v4()}.${fullConfig.format}`;
    const filePath = `${RNFS.DocumentDirectoryPath}/Recordings/${this.getDateFolder()}/${fileName}`;

    // Ensure directory exists
    const dir = filePath.substring(0, filePath.lastIndexOf('/'));
    const dirExists = await RNFS.exists(dir);
    if (!dirExists) {
      await RNFS.mkdir(dir);
    }

    const audioSet = {
      AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
      AudioSourceAndroid: AudioSourceAndroidType.MIC,
      AVEncoderAudioQualityKeyIOS: this.getIOSQuality(fullConfig.quality),
      AVNumberOfChannelsKeyIOS: fullConfig.isStereo ? 2 : 1,
      AVFormatIDKeyIOS: this.getIOSFormat(fullConfig.format),
      AVSampleRateKeyIOS: fullConfig.sampleRate,
      OutputFormatAndroid: OutputFormatAndroidType.AAC_ADTS,
    };

    await audioRecorderPlayer.startRecorder(filePath, audioSet);

    this.isRecording = true;
    this.isPaused = false;
    this.currentFilePath = filePath;
    this.recordingStartTime = Date.now();
    this.recordingDuration = 0;

    // Start amplitude monitoring
    this.startAmplitudeMonitoring();

    this.notifyListeners();

    return filePath;
  }

  async pauseRecording(): Promise<void> {
    if (!this.isRecording || this.isPaused) return;

    await audioRecorderPlayer.pauseRecorder();
    this.isPaused = true;
    this.recordingDuration += Date.now() - this.recordingStartTime;

    this.notifyListeners();
  }

  async resumeRecording(): Promise<void> {
    if (!this.isRecording || !this.isPaused) return;

    await audioRecorderPlayer.resumeRecorder();
    this.isPaused = false;
    this.recordingStartTime = Date.now();

    this.notifyListeners();
  }

  async stopRecording(): Promise<RecordingResult> {
    if (!this.isRecording) {
      throw new Error('No recording in progress');
    }

    await audioRecorderPlayer.stopRecorder();

    if (this.amplitudeInterval) {
      clearInterval(this.amplitudeInterval);
      this.amplitudeInterval = null;
    }

    const totalDuration = this.isPaused
      ? this.recordingDuration
      : this.recordingDuration + (Date.now() - this.recordingStartTime);

    const fileInfo = await RNFS.stat(this.currentFilePath!);

    const recordingResult: RecordingResult = {
      filePath: this.currentFilePath!,
      fileName: this.currentFilePath!.split('/').pop()!,
      duration: totalDuration / 1000, // Convert to seconds
      fileSize: fileInfo.size,
      format: this.currentFilePath!.split('.').pop()! as any,
      sampleRate: StorageService.getAudioQuality() === 'lossless' ? 96000 : 44100,
    };

    this.isRecording = false;
    this.isPaused = false;
    this.currentFilePath = null;
    this.recordingDuration = 0;

    this.notifyListeners();

    return recordingResult;
  }

  async deleteRecording(filePath: string): Promise<void> {
    await RNFS.unlink(filePath);
  }

  getCurrentState(): RecordingState {
    return {
      isRecording: this.isRecording,
      isPaused: this.isPaused,
      duration: this.getCurrentDuration(),
      currentAmplitude: this.currentAmplitude,
      filePath: this.currentFilePath,
    };
  }

  private getCurrentDuration(): number {
    if (!this.isRecording) return 0;
    if (this.isPaused) return this.recordingDuration;
    return this.recordingDuration + (Date.now() - this.recordingStartTime);
  }

  private startAmplitudeMonitoring() {
    audioRecorderPlayer.addRecordBackListener(e => {
      this.currentAmplitude = e.currentMetering || 0;
      this.notifyListeners();
    });
  }

  subscribe(id: string, callback: (state: RecordingState) => void) {
    this.listeners.set(id, callback);
    return () => this.listeners.delete(id);
  }

  private notifyListeners() {
    const state = this.getCurrentState();
    this.listeners.forEach(callback => callback(state));
  }

  private buildConfig(partial?: Partial<RecordingConfig>): RecordingConfig {
    return {
      quality: partial?.quality || StorageService.getAudioQuality(),
      format: partial?.format || StorageService.getAudioFormat(),
      isStereo: partial?.isStereo ?? false,
      sampleRate: this.getSampleRate(partial?.quality || StorageService.getAudioQuality()),
      silenceDetection: partial?.silenceDetection ?? false,
      silenceThreshold: partial?.silenceThreshold ?? -30,
    };
  }

  private getSampleRate(quality: string): number {
    switch (quality) {
      case 'low':
        return 8000;
      case 'standard':
        return 44100;
      case 'high':
        return 48000;
      case 'lossless':
        return 96000;
      default:
        return 44100;
    }
  }

  private getIOSQuality(quality: string): AVEncoderAudioQualityIOSType {
    switch (quality) {
      case 'low':
        return AVEncoderAudioQualityIOSType.low;
      case 'standard':
        return AVEncoderAudioQualityIOSType.medium;
      case 'high':
        return AVEncoderAudioQualityIOSType.high;
      case 'lossless':
        return AVEncoderAudioQualityIOSType.max;
      default:
        return AVEncoderAudioQualityIOSType.medium;
    }
  }

  private getIOSFormat(format: string): AVEncodingOption {
    switch (format) {
      case 'm4a':
        return AVEncodingOption.aac;
      case 'wav':
        return AVEncodingOption.lpcm;
      default:
        return AVEncodingOption.aac;
    }
  }

  private getDateFolder(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }
}

export const audioRecorderService = new AudioRecorderService();
