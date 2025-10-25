import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { useRecordingsStore } from '../../stores/recordingsStore';
import { useUIStore } from '../../stores/uiStore';
import { RecordingCard } from './components/RecordingCard';
import { EmptyState } from './components/EmptyState';
import { RecordingFAB } from '../../components/recording/RecordingFAB';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { colors, spacing } from '../../theme';
import { DatabaseService } from '../../services/storage/DatabaseService';
import { formatRecordingTitle } from '../../utils/formatters';
import { MainTabScreenProps } from '../../types/navigation';

type Props = MainTabScreenProps<'Recordings'>;

export const RecordingsListScreen: React.FC<Props> = ({ navigation }) => {
  const { recordings, isLoading, loadRecordings, addRecording } = useRecordingsStore();
  const { showRecordingOverlay, hideRecordingOverlay } = useUIStore();
  const recorder = useAudioRecorder();

  useEffect(() => {
    loadRecordings();
  }, []);

  const handleStartRecording = async () => {
    const filePath = await recorder.startRecording();
    if (filePath) {
      showRecordingOverlay();
    }
  };

  const handleStopRecording = async () => {
    const result = await recorder.stopRecording();
    if (result) {
      // Save recording to database
      const recording = await DatabaseService.createRecording({
        title: formatRecordingTitle('recording_{datetime}', recordings.length + 1),
        filename: result.fileName,
        duration: result.duration,
        fileSize: result.fileSize,
        qualityPreset: 'standard',
        sampleRate: result.sampleRate,
        format: result.format,
      });

      addRecording(recording);
      hideRecordingOverlay();
    }
  };

  const handleRecordingPress = (recordingId: string) => {
    navigation.navigate('RecordingDetail', { recordingId });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={recordings}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <RecordingCard recording={item} onPress={() => handleRecordingPress(item.id)} />
        )}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={styles.list}
      />
      <RecordingFAB
        isRecording={recorder.isRecording}
        onPress={recorder.isRecording ? handleStopRecording : handleStartRecording}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.md,
  },
});
