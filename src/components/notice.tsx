import { StyleSheet, View } from 'react-native';

import { radius, space, useTheme } from '@/theme';

import type { Tone } from './badge';
import { Text } from './text';

export function Notice({ message, tone }: { message: string; tone: Tone }) {
  const theme = useTheme();
  return (
    <View
      role={tone === 'bad' ? 'alert' : undefined}
      style={[styles.notice, { backgroundColor: theme[`${tone}Soft`] }]}
    >
      <Text variant="small" color={tone}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  notice: { padding: 12, marginVertical: space.xs, borderRadius: radius },
});
