import React from 'react';
import { ScrollView, View, Text, StyleSheet, Switch } from 'react-native';
import { useSettingsStore } from '../../stores/settingsStore';
import { Card } from '../../components/common/Card';
import { colors, spacing, typography } from '../../theme';
import { MainTabScreenProps } from '../../types/navigation';

type Props = MainTabScreenProps<'Settings'>;

export const SettingsScreen: React.FC<Props> = () => {
  const settings = useSettingsStore();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Audio Settings</Text>
      <Card>
        <View style={styles.setting}>
          <Text style={styles.settingLabel}>Audio Quality</Text>
          <Text style={styles.settingValue}>{settings.audio.quality}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.setting}>
          <Text style={styles.settingLabel}>Format</Text>
          <Text style={styles.settingValue}>{settings.audio.format.toUpperCase()}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.setting}>
          <Text style={styles.settingLabel}>Stereo Recording</Text>
          <Switch
            value={settings.audio.isStereo}
            onValueChange={settings.setIsStereo}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.background}
          />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Playback Settings</Text>
      <Card>
        <View style={styles.setting}>
          <Text style={styles.settingLabel}>Resume Playback</Text>
          <Switch
            value={settings.playback.resumePlayback}
            onValueChange={settings.setResumePlayback}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.background}
          />
        </View>
        <View style={styles.separator} />
        <View style={styles.setting}>
          <Text style={styles.settingLabel}>Skip Interval</Text>
          <Text style={styles.settingValue}>{settings.playback.skipInterval}s</Text>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>App Settings</Text>
      <Card>
        <View style={styles.setting}>
          <Text style={styles.settingLabel}>Theme</Text>
          <Text style={styles.settingValue}>{settings.app.theme}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.setting}>
          <Text style={styles.settingLabel}>Haptic Feedback</Text>
          <Switch
            value={settings.app.hapticEnabled}
            onValueChange={settings.setHapticEnabled}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.background}
          />
        </View>
        <View style={styles.separator} />
        <View style={styles.setting}>
          <Text style={styles.settingLabel}>Shake to Undo</Text>
          <Switch
            value={settings.app.shakeToUndo}
            onValueChange={() => {}}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.background}
          />
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  setting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  settingLabel: {
    ...typography.body,
    color: colors.text,
  },
  settingValue: {
    ...typography.body,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
});
