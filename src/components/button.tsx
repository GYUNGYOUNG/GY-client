import { ActivityIndicator, Pressable, type PressableProps, StyleSheet } from 'react-native';

import { radius, space, useTheme } from '@/theme';

import { Text } from './text';

type Props = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: 'primary' | 'outline' | 'plain';
  tone?: 'primary' | 'bad';
  loading?: boolean;
};

export function Button({
  label,
  variant = 'outline',
  tone = 'primary',
  loading = false,
  disabled,
  ...props
}: Props) {
  const theme = useTheme();
  const filled = variant === 'primary';
  const inactive = disabled || loading;
  return (
    <Pressable
      role="button"
      aria-busy={loading}
      disabled={inactive}
      {...props}
      style={({ pressed }) => [
        styles.button,
        variant === 'plain' && styles.plain,
        {
          backgroundColor: filled ? theme.primary : 'transparent',
          borderColor: variant === 'outline' ? theme.border : 'transparent',
          opacity: inactive ? 0.5 : pressed ? 0.7 : 1,
        },
      ]}
    >
      {loading && <ActivityIndicator color={filled ? theme.onPrimary : theme[tone]} />}
      <Text variant="strong" color={filled ? 'onPrimary' : tone}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    paddingHorizontal: space.md,
    borderWidth: 1,
    borderRadius: radius,
  },
  plain: { minHeight: 44, paddingHorizontal: space.sm },
});
