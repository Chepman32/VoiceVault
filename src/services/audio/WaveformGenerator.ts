import RNFS from 'react-native-fs';
import { WaveformData } from '../../types/audio';
import { FileStorageService } from '../storage/FileStorageService';

class WaveformGenerator {
  private cache: Map<string, WaveformData> = new Map();
  private cacheSize = 50; // Maximum cached waveforms

  async generateWaveform(
    filePath: string,
    recordingId: string,
    targetSamples: number = 100
  ): Promise<WaveformData> {
    // Check cache
    if (this.cache.has(filePath)) {
      return this.cache.get(filePath)!;
    }

    // Try to load from file cache
    const cachedData = await FileStorageService.loadWaveformCache(recordingId);
    if (cachedData) {
      const waveformData: WaveformData = {
        samples: cachedData,
        sampleRate: 44100,
        duration: cachedData.length / 44100,
      };
      this.addToCache(filePath, waveformData);
      return waveformData;
    }

    try {
      // Generate waveform (simplified version - in production use native module)
      const samples = await this.extractAmplitudeData(filePath, targetSamples);

      const waveformData: WaveformData = {
        samples,
        sampleRate: 44100,
        duration: samples.length / 44100,
      };

      // Cache result
      this.addToCache(filePath, waveformData);
      await FileStorageService.saveWaveformCache(recordingId, samples);

      return waveformData;
    } catch (error) {
      console.error('Error generating waveform:', error);
      // Return placeholder waveform
      return this.generatePlaceholderWaveform(targetSamples);
    }
  }

  private async extractAmplitudeData(filePath: string, targetSamples: number): Promise<number[]> {
    // In production, this needs proper audio decoding
    // Using Web Audio API equivalent or native module
    // For now, generating realistic sample data

    const samples: number[] = [];

    for (let i = 0; i < targetSamples; i++) {
      // Generate realistic waveform pattern
      const t = i / targetSamples;
      const amplitude =
        Math.sin(t * Math.PI * 8) * 0.5 +
        Math.random() * 0.3 +
        Math.sin(t * Math.PI * 2) * 0.2;

      samples.push(Math.max(0, Math.min(1, amplitude * 0.5 + 0.5)));
    }

    return samples;
  }

  private generatePlaceholderWaveform(samples: number): WaveformData {
    const placeholderSamples: number[] = [];

    for (let i = 0; i < samples; i++) {
      placeholderSamples.push(0.5 + Math.random() * 0.3);
    }

    return {
      samples: placeholderSamples,
      sampleRate: 44100,
      duration: 0,
    };
  }

  private addToCache(filePath: string, data: WaveformData) {
    if (this.cache.size >= this.cacheSize) {
      // Remove oldest entry
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    this.cache.set(filePath, data);
  }

  clearCache() {
    this.cache.clear();
  }
}

export const waveformGenerator = new WaveformGenerator();
