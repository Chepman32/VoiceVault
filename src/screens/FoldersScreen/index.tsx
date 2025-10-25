import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { useFoldersStore } from '../../stores/foldersStore';
import { colors, spacing, typography } from '../../theme';
import { MainTabScreenProps } from '../../types/navigation';

type Props = MainTabScreenProps<'Folders'>;

export const FoldersScreen: React.FC<Props> = () => {
  const { folders, loadFolders } = useFoldersStore();

  useEffect(() => {
    loadFolders();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={folders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.folderCard}>
            <Text style={styles.folderName}>{item.name}</Text>
          </View>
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
  list: {
    padding: spacing.md,
  },
  folderCard: {
    backgroundColor: colors.card,
    padding: spacing.lg,
    borderRadius: 12,
    marginBottom: spacing.md,
  },
  folderName: {
    ...typography.h4,
    color: colors.text,
  },
});
