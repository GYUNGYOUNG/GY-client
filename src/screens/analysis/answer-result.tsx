import type { PropsWithChildren } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import type { Answer, AnswerAnalysis, Check, SentenceFix } from '@/api/types';
import { Badge, type Tone } from '@/components/badge';
import { Card } from '@/components/card';
import { Text } from '@/components/text';
import { radius, space, useTheme, WIDE } from '@/theme';
import { countChars } from '@/utils';

const LEVEL_TONE: Record<Check['level'], Tone> = { 충분: 'good', 보통: 'warn', 부족: 'bad' };

export function AnswerResult({ answer, analysis }: { answer: Answer; analysis: AnswerAnalysis }) {
  const count = countChars(answer.text);
  const checks: [string, Check][] = [
    ['경험의 구체성', analysis.specificity],
    ['문제 해결 과정', analysis.problem_solving],
    ['주장에 대한 근거', analysis.support],
    [answer.question ? '문항 충족' : '전체 완성도', analysis.question_fit],
  ];

  return (
    <>
      <Card>
        {answer.question !== '' && <Text variant="strong">{answer.question}</Text>}
        <Text>{answer.text}</Text>
        <Text variant="small" color="muted">
          공백 포함 {count.withSpaces.toLocaleString()}자 · 공백 제외{' '}
          {count.withoutSpaces.toLocaleString()}자
        </Text>
      </Card>

      <Section title="핵심 역량" empty="근거 문장이 뚜렷한 역량을 찾지 못했습니다.">
        {analysis.competencies.map((competency, index) => (
          <Card key={index}>
            <Text variant="strong">{competency.name}</Text>
            {competency.evidence.map((sentence, i) => (
              <Quote key={i}>{sentence}</Quote>
            ))}
            <Text>{competency.comment}</Text>
          </Card>
        ))}
      </Section>
      {analysis.keywords.length > 0 && (
        <View style={styles.keywords}>
          {analysis.keywords.map((keyword) => (
            <Badge key={keyword} label={keyword} />
          ))}
        </View>
      )}

      <Section title="문장 개선" empty="고칠 문장을 찾지 못했습니다.">
        {analysis.sentence_fixes.map((fix, index) => (
          <FixCard key={index} fix={fix} />
        ))}
      </Section>

      <Section title="내용 분석">
        <Card style={styles.checks}>
          {checks.map(([label, check]) => (
            <View key={label} style={styles.check}>
              <View style={styles.checkTitle}>
                <Text variant="strong">{label}</Text>
                <Badge label={check.level} tone={LEVEL_TONE[check.level]} />
              </View>
              <Text>{check.comment}</Text>
            </View>
          ))}
        </Card>
      </Section>

      {analysis.repetitions.length > 0 && (
        <Section title="반복되는 내용">
          {analysis.repetitions.map((repetition, index) => (
            <Card key={index}>
              <Text variant="strong">{repetition.content}</Text>
              <Text>{repetition.suggestion}</Text>
            </Card>
          ))}
        </Section>
      )}

      <Section title="개선 방향" empty="추가로 제안할 내용이 없습니다.">
        {analysis.improvements.map((improvement, index) => (
          <Card key={index}>
            <Text variant="strong">{improvement.problem}</Text>
            <Text>{improvement.recommendation}</Text>
            <Text variant="small" color="muted">
              개선 예시
            </Text>
            <Quote>{improvement.example}</Quote>
          </Card>
        ))}
      </Section>
    </>
  );
}

function Section({ title, empty, children }: PropsWithChildren<{ title: string; empty?: string }>) {
  const isEmpty = Array.isArray(children) && children.length === 0;
  return (
    <View style={styles.section}>
      <Text variant="heading">{title}</Text>
      {isEmpty ? <Text color="muted">{empty}</Text> : children}
    </View>
  );
}

function Quote({ children }: { children: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.quote, { backgroundColor: theme.goodSoft }]}>
      <Text>{children}</Text>
    </View>
  );
}

function FixCard({ fix }: { fix: SentenceFix }) {
  const theme = useTheme();
  const wide = useWindowDimensions().width >= WIDE;
  return (
    <Card>
      <Badge label={fix.kind} tone="warn" />
      <View style={[styles.compare, wide && styles.row]}>
        <View style={[styles.quote, wide && styles.half, { backgroundColor: theme.badSoft }]}>
          <Text variant="small" color="bad">
            수정 전
          </Text>
          <Text>{fix.original}</Text>
        </View>
        <View style={[styles.quote, wide && styles.half, { backgroundColor: theme.goodSoft }]}>
          <Text variant="small" color="good">
            수정 후
          </Text>
          <Text>{fix.revised}</Text>
        </View>
      </View>
      <Text variant="small" color="muted">
        {fix.reason}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  section: { gap: space.sm, marginTop: space.sm },
  keywords: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  checks: { gap: space.md },
  check: { gap: space.xs },
  checkTitle: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  quote: { padding: 12, borderRadius: radius - 4 },
  compare: { gap: space.sm },
  row: { flexDirection: 'row' },
  half: { flex: 1 },
});
