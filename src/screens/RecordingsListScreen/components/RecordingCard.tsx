import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Recording } from '../../../models/Recording';
import { Card } from '../../../components/common/Card';
import { Waveform } from '../../../components/audio/Waveform';
import { colors, spacing, typography } from '../../../theme';
import { formatDurationTime, formatRelativeDate, formatFileSize } from '../../../utils/formatters';

interface RecordingCardProps {
  recording: Recording;
  onPress: () => void;
}

export const RecordingCard: React.FC<RecordingCardProps> = ({ recording, onPress }) => {
  // Generate sample waveform if not available
  const sampleWaveform = recording.waveformData || Array.from({ length: 50 }, () => Math.random());

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {recording.title}
          </Text>
          <Text style={styles.date}>{formatRelativeDate(recording.createdAt)}</Text>
        </View>

        <Waveform samples={sampleWaveform} height={40} progress={0} />

        <View style={styles.footer}>
          <Text style={styles.duration}>{formatDurationTime(recording.duration)}</Text>
          <Text style={styles.size}>{formatFileSize(recording.fileSize)}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h4,
    color: colors.text,
    flex: 1,
  },
  date: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  duration: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  size: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
});
