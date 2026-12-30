import { ActivityIndicator } from 'react-native';

import { useTheme } from '@/theme';

import { Button } from './button';
import { Notice } from './notice';

/** 데이터가 아직 없을 때의 로딩·오류 표시 */
export function LoadState({ error, onRetry }: { error?: string; onRetry: () => void }) {
  const theme = useTheme();
  if (!error) return <ActivityIndicator color={theme.primary} aria-label="불러오는 중" />;
  return (
    <>
      <Notice tone="bad" message={error} />
      <Button label="다시 시도" onPress={onRetry} />
    </>
  );
}
