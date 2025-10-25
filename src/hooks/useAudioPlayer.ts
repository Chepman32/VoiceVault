import { usePlayerStore } from '../stores/playerStore';
import { haptics } from '../utils/haptics';

export const useAudioPlayer = () => {
  const playerStore = usePlayerStore();

  const play = async (recordingId: string, filePath: string, startPosition?: number) => {
    haptics.light();
    await playerStore.play(recordingId, filePath, startPosition);
  };

  const pause = async () => {
    haptics.light();
    await playerStore.pause();
  };

  const resume = async () => {
    haptics.light();
    await playerStore.resume();
  };

  const stop = async () => {
    haptics.light();
    await playerStore.stop();
  };

  const seekTo = async (position: number) => {
    await playerStore.seekTo(position);
  };

  const skipForward = async (seconds?: number) => {
    haptics.selection();
    await playerStore.skipForward(seconds);
  };

  const skipBackward = async (seconds?: number) => {
    haptics.selection();
    await playerStore.skipBackward(seconds);
  };

  const setSpeed = async (speed: number) => {
    haptics.light();
    await playerStore.setSpeed(speed);
  };

  return {
    ...playerStore,
    play,
    pause,
    resume,
    stop,
    seekTo,
    skipForward,
    skipBackward,
    setSpeed,
  };
};
