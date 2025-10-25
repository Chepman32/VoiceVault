import { haptics, HapticType } from '../utils/haptics';
import { useSettingsStore } from '../stores/settingsStore';

export const useHaptics = () => {
  const { app } = useSettingsStore();

  const trigger = (type: HapticType) => {
    if (app.hapticEnabled) {
      haptics[type]();
    }
  };

  return {
    trigger,
    light: () => trigger('light'),
    medium: () => trigger('medium'),
    heavy: () => trigger('heavy'),
    success: () => trigger('success'),
    warning: () => trigger('warning'),
    error: () => trigger('error'),
    selection: () => trigger('selection'),
  };
};
