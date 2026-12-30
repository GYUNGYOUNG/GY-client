import { StyleSheet, Text as RNText, type TextProps } from 'react-native';

import { type Theme, useTheme } from '@/theme';

type Props = TextProps & { variant?: keyof typeof styles; color?: keyof Theme };

export function Text({ variant = 'body', color = 'text', style, ...props }: Props) {
  const theme = useTheme();
  const isHeading = variant === 'title' || variant === 'heading';
  return (
    <RNText
      role={isHeading ? 'heading' : undefined}
      {...props}
      style={[styles[variant], { color: theme[color] }, style]}
    />
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, lineHeight: 33, fontWeight: '700' },
  heading: { fontSize: 18, lineHeight: 26, fontWeight: '700' },
  strong: { fontSize: 16, lineHeight: 25, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 25 },
  small: { fontSize: 14, lineHeight: 21 },
});
