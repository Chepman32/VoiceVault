import { useEffect, useState } from 'react';
import { audioRecorderService } from '../services/audio/AudioRecorderService';
import { RecordingState, RecordingResult } from '../types/audio';
import { requestMicrophonePermission } from '../utils/permissions';
import { haptics } from '../utils/haptics';

export const useAudioRecorder = () => {
  const [state, setState] = useState<RecordingState>({
    isRecording: false,
    isPaused: false,
    duration: 0,
    currentAmplitude: 0,
    filePath: null,
  });

  useEffect(() => {
    const unsubscribe = audioRecorderService.subscribe('hook', newState => {
      setState(newState);
    });

    return unsubscribe;
  }, []);

  const startRecording = async (): Promise<string | null> => {
    const hasPermission = await requestMicrophonePermission();
    if (!hasPermission) {
      return null;
    }

    try {
      haptics.medium();
      const filePath = await audioRecorderService.startRecording();
      return filePath;
    } catch (error) {
      console.error('Error starting recording:', error);
      return null;
    }
  };

  const pauseRecording = async (): Promise<void> => {
    haptics.light();
    await audioRecorderService.pauseRecording();
  };

  const resumeRecording = async (): Promise<void> => {
    haptics.light();
    await audioRecorderService.resumeRecording();
  };

  const stopRecording = async (): Promise<RecordingResult | null> => {
    try {
      haptics.success();
      const result = await audioRecorderService.stopRecording();
      return result;
    } catch (error) {
      console.error('Error stopping recording:', error);
      return null;
    }
  };

  return {
    ...state,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
  };
};
