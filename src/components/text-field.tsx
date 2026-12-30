import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';

import { radius, space, useTheme } from '@/theme';

import { Text } from './text';

export function TextField({ label, style, ...props }: TextInputProps & { label: string }) {
  const theme = useTheme();
  return (
    <View style={styles.field}>
      <Text variant="strong">{label}</Text>
      <TextInput
        aria-label={label}
        placeholderTextColor={theme.muted}
        {...props}
        style={[
          styles.input,
          props.multiline && styles.multiline,
          { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border },
          style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: space.xs },
  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderRadius: radius,
  },
  multiline: { minHeight: 220, lineHeight: 25, textAlignVertical: 'top' },
});
