import { Platform, PermissionsAndroid, Alert } from 'react-native';

export const requestMicrophonePermission = async (): Promise<boolean> => {
  if (Platform.OS === 'ios') {
    // iOS permissions are handled through Info.plist
    // The permission prompt will appear automatically on first use
    return true;
  }

  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: 'Microphone Permission',
        message: 'VoiceVault needs access to your microphone to record audio',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      }
    );

    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (err) {
    console.error('Error requesting microphone permission:', err);
    return false;
  }
};

export const checkMicrophonePermission = async (): Promise<boolean> => {
  if (Platform.OS === 'ios') {
    return true;
  }

  try {
    const granted = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
    );
    return granted;
  } catch (err) {
    console.error('Error checking microphone permission:', err);
    return false;
  }
};

export const showPermissionDeniedAlert = () => {
  Alert.alert(
    'Microphone Permission Required',
    'VoiceVault needs microphone access to record audio. Please enable it in your device settings.',
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Open Settings',
        onPress: () => {
          // Open app settings
          if (Platform.OS === 'ios') {
            // Linking.openURL('app-settings:');
          } else {
            // Linking.openSettings();
          }
        },
      },
    ]
  );
};
