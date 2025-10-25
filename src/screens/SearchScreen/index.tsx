import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useRecordingsStore } from '../../stores/recordingsStore';
import { Input } from '../../components/common/Input';
import { RecordingCard } from '../RecordingsListScreen/components/RecordingCard';
import { colors, spacing } from '../../theme';
import { MainTabScreenProps } from '../../types/navigation';
import { Recording } from '../../models/Recording';

type Props = MainTabScreenProps<'Search'>;

export const SearchScreen: React.FC<Props> = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Recording[]>([]);
  const { searchRecordings } = useRecordingsStore();

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (text.length > 2) {
      const searchResults = await searchRecordings(text);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  };

  const handleRecordingPress = (recordingId: string) => {
    navigation.navigate('RecordingDetail', { recordingId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Input
          value={query}
          onChangeText={handleSearch}
          placeholder="Search recordings..."
          style={styles.searchInput}
        />
      </View>
      <FlatList
        data={results}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <RecordingCard recording={item} onPress={() => handleRecordingPress(item.id)} />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    padding: spacing.md,
  },
  searchInput: {
    marginBottom: 0,
  },
  list: {
    padding: spacing.md,
  },
});
