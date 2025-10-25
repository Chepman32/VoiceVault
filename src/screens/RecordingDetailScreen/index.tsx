import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { RootStackScreenProps } from '../../types/navigation';
import { DatabaseService } from '../../services/storage/DatabaseService';
import { Recording } from '../../models/Recording';
import { PlayPauseButton } from '../../components/audio/PlayPauseButton';
import { Waveform } from '../../components/audio/Waveform';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { colors, spacing, typography } from '../../theme';
import { formatDurationTime, formatFileSize, formatDateTime } from '../../utils/formatters';
import RNFS from 'react-native-fs';

type Props = RootStackScreenProps<'RecordingDetail'>;

export const RecordingDetailScreen: React.FC<Props> = ({ route }) => {
  const { recordingId } = route.params;
  const [recording, setRecording] = useState<Recording | null>(null);
  const player = useAudioPlayer();

  useEffect(() => {
    loadRecording();
  }, [recordingId]);

  const loadRecording = async () => {
    const rec = await DatabaseService.getRecording(recordingId);
    setRecording(rec);
  };

  const handlePlayPause = async () => {
    if (!recording) return;

    const filePath = `${RNFS.DocumentDirectoryPath}/Recordings/${recording.filename}`;

    if (player.isPlaying && player.currentRecordingId === recording.id) {
      await player.pause();
    } else if (player.currentRecordingId === recording.id && !player.isPlaying) {
      await player.resume();
    } else {
      await player.play(recording.id, filePath);
    }
  };

  if (!recording) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const sampleWaveform = recording.waveformData || Array.from({ length: 100 }, () => Math.random());
  const progress =
    player.currentRecordingId === recording.id ? player.currentTime / player.duration : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{recording.title}</Text>
      <Text style={styles.date}>{formatDateTime(recording.createdAt)}</Text>

      <View style={styles.waveformContainer}>
        <Waveform samples={sampleWaveform} height={120} progress={progress} />
      </View>

      <View style={styles.controls}>
        <PlayPauseButton
          isPlaying={player.isPlaying && player.currentRecordingId === recording.id}
          onPress={handlePlayPause}
          size={80}
        />
      </View>

      <View style={styles.info}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Duration</Text>
          <Text style={styles.infoValue}>{formatDurationTime(recording.duration)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Size</Text>
          <Text style={styles.infoValue}>{formatFileSize(recording.fileSize)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Quality</Text>
          <Text style={styles.infoValue}>{recording.qualityPreset}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Format</Text>
          <Text style={styles.infoValue}>{recording.format.toUpperCase()}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  date: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  waveformContainer: {
    marginVertical: spacing.xl,
  },
  controls: {
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  info: {
    marginTop: spacing.xl,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  infoValue: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
});
