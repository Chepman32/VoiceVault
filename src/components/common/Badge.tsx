import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius, spacing, typography } from '../../theme';

interface BadgeProps {
  text: string;
  variant?: 'primary' | 'success' | 'error' | 'warning' | 'info';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ text, variant = 'primary', style }) => {
  return (
    <View style={[styles.badge, styles[variant], style]}>
      <Text style={[styles.text, styles[`${variant}Text`]]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  text: {
    ...typography.caption,
    fontWeight: '600',
  },
  primary: {
    backgroundColor: colors.primary,
  },
  primaryText: {
    color: colors.background,
  },
  success: {
    backgroundColor: colors.success,
  },
  successText: {
    color: colors.background,
  },
  error: {
    backgroundColor: colors.error,
  },
  errorText: {
    color: colors.background,
  },
  warning: {
    backgroundColor: colors.warning,
  },
  warningText: {
    color: colors.background,
  },
  info: {
    backgroundColor: colors.info,
  },
  infoText: {
    color: colors.background,
  },
});
