import { View } from 'react-native';

import { Text } from '@/components/text';
import type { Theme } from '@/theme';

type Props = { title: string; color: keyof Theme; items: string[] };

export function Bullets({ title, color, items }: Props) {
  if (items.length === 0) return null;
  return (
    <View>
      <Text variant="strong" color={color}>
        {title}
      </Text>
      {items.map((item, index) => (
        <Text key={index}>• {item}</Text>
      ))}
    </View>
  );
}
