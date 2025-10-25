import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
} from 'react-native-reanimated';
import { colors, shadows } from '../../theme';

interface RecordingFABProps {
  isRecording: boolean;
  onPress: () => void;
}

export const RecordingFAB: React.FC<RecordingFABProps> = ({ isRecording, onPress }) => {
  const animatedStyle = useAnimatedStyle(() => {
    if (isRecording) {
      return {
        transform: [
          {
            scale: withRepeat(withSequence(withSpring(1), withSpring(1.1)), -1, true),
          },
        ],
      };
    }
    return {
      transform: [{ scale: 1 }],
    };
  });

  return (
    <TouchableOpacity onPress={onPress} style={styles.container} activeOpacity={0.8}>
      <Animated.View style={[styles.fab, animatedStyle]}>
        <View style={[styles.icon, isRecording && styles.recordingIcon]} />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    zIndex: 1000,
  },
  fab: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.xl,
  },
  icon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.recording,
  },
  recordingIcon: {
    borderRadius: 6,
    width: 24,
    height: 24,
  },
});
