import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './navigation/RootNavigator';
import { useSettingsStore } from './stores/settingsStore';
import { iapService } from './services/iap/IAPService';

const App: React.FC = () => {
  const { loadSettings } = useSettingsStore();

  useEffect(() => {
    // Initialize app
    loadSettings();
    iapService.initialize();

    return () => {
      // Cleanup
      iapService.cleanup();
    };
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
