import { router } from 'expo-router';
import { useState } from 'react';

import { createAnalysis } from '@/api/client';
import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { TextField } from '@/components/text-field';

import { AnswerForm, type Draft, MAX_TEXT } from './answer-form';

const MAX_ANSWERS = 10;

let nextKey = 0;
const emptyDraft = (): Draft => ({ key: nextKey++, question: '', text: '' });

export function Write() {
  const [title, setTitle] = useState('');
  const [drafts, setDrafts] = useState(() => [emptyDraft()]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const update = (key: number, change: Partial<Draft>) =>
    setDrafts((all) => all.map((d) => (d.key === key ? { ...d, ...change } : d)));

  const submit = async () => {
    const problem = findProblem(drafts);
    setError(problem);
    if (problem) return;

    setLoading(true);
    try {
      const { id } = await createAnalysis({
        title: title.trim(),
        answers: drafts.map(({ question, text }) => ({
          question: question.trim(),
          text: text.trim(),
        })),
      });
      router.push(`/analyses/${id}`);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Text variant="title">자기소개서를 문항별로 입력하세요</Text>
      <Text color="muted">
        맞춤법과 문장, 핵심 역량과 그 근거, 보완할 점을 분석해 드립니다. 입력한 내용은 분석을 위해
        AI 서비스로 전송됩니다.
      </Text>

      <TextField
        label="제목 (선택)"
        placeholder="예: 상반기 공채 지원서"
        value={title}
        onChangeText={setTitle}
        maxLength={100}
        editable={!loading}
      />
      {drafts.map((draft, index) => (
        <AnswerForm
          key={draft.key}
          number={index + 1}
          draft={draft}
          disabled={loading}
          onChange={(change) => update(draft.key, change)}
          onRemove={
            drafts.length > 1
              ? () => setDrafts((all) => all.filter((d) => d.key !== draft.key))
              : undefined
          }
        />
      ))}
      {drafts.length < MAX_ANSWERS && (
        <Button
          label="문항 추가"
          disabled={loading}
          onPress={() => setDrafts((all) => [...all, emptyDraft()])}
        />
      )}

      {error && <Notice tone="bad" message={error} />}
      <Button
        label={loading ? '분석하고 있습니다' : '분석하기'}
        variant="primary"
        loading={loading}
        onPress={submit}
      />
      {loading && <Text color="muted">글이 길면 몇 분 걸릴 수 있습니다. 화면을 닫지 마세요.</Text>}
    </Screen>
  );
}

function findProblem(drafts: Draft[]): string | undefined {
  const empty = drafts.findIndex((d) => !d.text.trim());
  if (empty >= 0) return `문항 ${empty + 1}의 내용을 입력해 주세요.`;
  const long = drafts.findIndex((d) => d.text.trim().length > MAX_TEXT);
  if (long >= 0) return `문항 ${long + 1}은 ${MAX_TEXT.toLocaleString()}자까지 입력할 수 있습니다.`;
  return undefined;
}
