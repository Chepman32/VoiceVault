import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme';

interface WaveformProps {
  samples: number[];
  progress?: number;
  height?: number;
  barWidth?: number;
  barGap?: number;
  activeColor?: string;
  inactiveColor?: string;
}

export const Waveform: React.FC<WaveformProps> = ({
  samples,
  progress = 0,
  height = 60,
  barWidth = 3,
  barGap = 2,
  activeColor = colors.waveformActive,
  inactiveColor = colors.waveformInactive,
}) => {
  return (
    <View style={[styles.container, { height }]}>
      {samples.map((amplitude, index) => {
        const barHeight = Math.max(4, amplitude * height);
        const isActive = index < samples.length * progress;

        return (
          <View
            key={index}
            style={[
              styles.bar,
              {
                width: barWidth,
                height: barHeight,
                backgroundColor: isActive ? activeColor : inactiveColor,
                marginRight: barGap,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bar: {
    borderRadius: 2,
  },
});
