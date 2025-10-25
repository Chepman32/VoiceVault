import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  interpolate,
} from 'react-native-reanimated';
import { colors, shadows } from '../../theme';

interface PlayPauseButtonProps {
  isPlaying: boolean;
  onPress: () => void;
  size?: number;
}

export const PlayPauseButton: React.FC<PlayPauseButtonProps> = ({
  isPlaying,
  onPress,
  size = 60,
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    const scale = withSpring(isPlaying ? 1 : 1.1);
    return { transform: [{ scale }] };
  });

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Animated.View
        style={[
          styles.button,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
          animatedStyle,
        ]}>
        {isPlaying ? (
          <View style={styles.pauseIcon}>
            <View style={[styles.pauseBar, { width: size * 0.15, height: size * 0.4 }]} />
            <View style={[styles.pauseBar, { width: size * 0.15, height: size * 0.4 }]} />
          </View>
        ) : (
          <View
            style={[
              styles.playIcon,
              {
                borderLeftWidth: size * 0.3,
                borderTopWidth: size * 0.2,
                borderBottomWidth: size * 0.2,
              },
            ]}
          />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.lg,
  },
  playIcon: {
    width: 0,
    height: 0,
    marginLeft: 4,
    borderLeftColor: colors.background,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderStyle: 'solid',
  },
  pauseIcon: {
    flexDirection: 'row',
    gap: 6,
  },
  pauseBar: {
    backgroundColor: colors.background,
    borderRadius: 2,
  },
});
