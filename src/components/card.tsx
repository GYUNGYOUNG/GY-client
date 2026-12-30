import { StyleSheet, View, type ViewProps } from 'react-native';

import { radius, space, useTheme } from '@/theme';

export function Card({ style, ...props }: ViewProps) {
  const theme = useTheme();
  return (
    <View
      {...props}
      style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }, style]}
    />
  );
}

const styles = StyleSheet.create({
  card: { padding: space.md, gap: space.sm, borderWidth: 1, borderRadius: radius },
});
