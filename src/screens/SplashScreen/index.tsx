import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '../../types/navigation';
import { colors, typography } from '../../theme';
import { DatabaseService } from '../../services/storage/DatabaseService';
import { FileStorageService } from '../../services/storage/FileStorageService';

type Props = RootStackScreenProps<'Splash'>;

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Initialize database
      await DatabaseService.initialize();

      // Initialize file storage
      await FileStorageService.initialize();

      // Wait for a bit to show splash
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Navigate to main app
      navigation.replace('MainTabs');
    } catch (error) {
      console.error('Error initializing app:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🎤</Text>
      <Text style={styles.title}>VoiceVault</Text>
      <Text style={styles.subtitle}>Professional Voice Recording</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontSize: 120,
    marginBottom: 20,
  },
  title: {
    ...typography.h1,
    color: colors.background,
    marginBottom: 10,
  },
  subtitle: {
    ...typography.body,
    color: colors.background,
    opacity: 0.9,
  },
});
