import { StyleSheet, View } from 'react-native';

import { space, useTheme } from '@/theme';

import { Text } from './text';

export type Tone = 'good' | 'warn' | 'bad';

export function Badge({ label, tone = 'good' }: { label: string; tone?: Tone }) {
  const theme = useTheme();
  return (
    <View style={[styles.badge, { backgroundColor: theme[`${tone}Soft`] }]}>
      <Text variant="small" color={tone} style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 6 },
  label: { fontWeight: '600' },
});
