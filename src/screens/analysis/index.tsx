import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { deleteAnalysis, getAnalysis } from '@/api/client';
import type { Analysis as AnalysisData } from '@/api/types';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { LoadState } from '@/components/load-state';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { useLoad } from '@/hooks/use-load';
import { space } from '@/theme';
import { formatDate } from '@/utils';

import { AnswerResult } from './answer-result';
import { Bullets } from './bullets';

export function Analysis({ load }: { load: () => ReturnType<typeof getAnalysis> }) {
  const { data, error, retry } = useLoad(load);
  return (
    <Screen>
      <Stack.Screen options={{ title: '분석 결과' }} />
      {data ? <Result analysis={data} /> : <LoadState error={error} onRetry={retry} />}
    </Screen>
  );
}

function Result({ analysis }: { analysis: AnalysisData }) {
  const { overall, answers } = analysis.result;
  const [selected, setSelected] = useState(0);
  return (
    <>
      <View>
        <Text variant="title">{analysis.title}</Text>
        <Text variant="small" color="muted">
          {formatDate(analysis.created_at)}
        </Text>
      </View>

      <Card>
        <Text variant="heading">종합 피드백</Text>
        <Text>{overall.summary}</Text>
        <Bullets title="잘한 점" color="good" items={overall.strengths} />
        <Bullets title="보완할 점" color="bad" items={overall.weaknesses} />
      </Card>

      {answers.length > 1 && (
        <View role="tablist" style={styles.tabs}>
          {answers.map((_, index) => (
            <Button
              key={index}
              role="tab"
              aria-selected={index === selected}
              label={`문항 ${index + 1}`}
              variant={index === selected ? 'primary' : 'outline'}
              onPress={() => setSelected(index)}
            />
          ))}
        </View>
      )}
      <AnswerResult answer={analysis.answers[selected]} analysis={answers[selected]} />

      <DeleteButton id={analysis.id} />
    </>
  );
}

function DeleteButton({ id }: { id: number }) {
  const [step, setStep] = useState<'idle' | 'confirm' | 'deleting'>('idle');
  const [error, setError] = useState<string>();

  const remove = async () => {
    setStep('deleting');
    setError(undefined);
    try {
      await deleteAnalysis(id);
      router.dismissTo('/analyses');
    } catch (e) {
      setError((e as Error).message);
      setStep('confirm');
    }
  };

  if (step === 'idle') {
    return (
      <Button label="기록 삭제" variant="plain" tone="bad" onPress={() => setStep('confirm')} />
    );
  }
  return (
    <Card>
      <Text>이 기록을 삭제할까요? 삭제하면 되돌릴 수 없습니다.</Text>
      {error && <Notice tone="bad" message={error} />}
      <View style={styles.confirm}>
        <Button label="취소" disabled={step === 'deleting'} onPress={() => setStep('idle')} />
        <Button label="삭제" tone="bad" loading={step === 'deleting'} onPress={remove} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  confirm: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
});
