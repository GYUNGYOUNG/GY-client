import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { pickPdfText } from '@/api/pick-pdf';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Notice } from '@/components/notice';
import { Text } from '@/components/text';
import { TextField } from '@/components/text-field';
import { space } from '@/theme';
import { countChars } from '@/utils';

export const MAX_TEXT = 10_000;

export type Draft = { key: number; question: string; text: string };

type Props = {
  number: number;
  draft: Draft;
  disabled: boolean;
  onChange: (change: Partial<Draft>) => void;
  onRemove?: () => void;
};

export function AnswerForm({ number, draft, disabled, onChange, onRemove }: Props) {
  const [reading, setReading] = useState(false);
  const [error, setError] = useState<string>();
  const count = countChars(draft.text);
  const locked = disabled || reading;

  const loadPdf = async () => {
    setError(undefined);
    try {
      const text = await pickPdfText(() => setReading(true));
      if (text !== undefined) onChange({ text });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setReading(false);
    }
  };

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text variant="heading">문항 {number}</Text>
        {onRemove && (
          <Button
            label="삭제"
            aria-label={`문항 ${number} 삭제`}
            variant="plain"
            tone="bad"
            disabled={locked}
            onPress={onRemove}
          />
        )}
      </View>
      <TextField
        label="질문 (선택)"
        placeholder="예: 협업을 통해 문제를 해결한 경험을 작성해 주세요."
        value={draft.question}
        onChangeText={(question) => onChange({ question })}
        maxLength={1000}
        editable={!locked}
      />
      <TextField
        label="내용"
        placeholder="자기소개서 내용을 입력하거나 PDF를 불러오세요."
        value={draft.text}
        onChangeText={(text) => onChange({ text })}
        multiline
        editable={!locked}
      />
      <View style={styles.footer}>
        <Text variant="small" color={draft.text.trim().length > MAX_TEXT ? 'bad' : 'muted'}>
          공백 포함 {count.withSpaces.toLocaleString()}자 · 공백 제외{' '}
          {count.withoutSpaces.toLocaleString()}자
        </Text>
        <Button
          label={draft.text ? 'PDF로 바꾸기' : 'PDF 불러오기'}
          loading={reading}
          disabled={disabled}
          onPress={loadPdf}
        />
      </View>
      {error && <Notice tone="bad" message={error} />}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: space.md },
  header: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
  },
});
