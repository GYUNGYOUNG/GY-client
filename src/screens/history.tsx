import { Link, router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { listAnalyses } from '@/api/client';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { LoadState } from '@/components/load-state';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { useLoad } from '@/hooks/use-load';
import { formatDate } from '@/utils';

export function History() {
  const { data, error, retry } = useLoad(listAnalyses);
  return (
    <Screen>
      {!data && <LoadState error={error} onRetry={retry} />}
      {data?.length === 0 && (
        <>
          <Text color="muted">아직 분석한 자기소개서가 없습니다.</Text>
          <Button label="자기소개서 분석하기" onPress={() => router.dismissTo('/')} />
        </>
      )}
      {data?.map((item) => (
        <Link key={item.id} href={`/analyses/${item.id}`} asChild>
          <Pressable style={styles.item}>
            <Card>
              <Text variant="strong">{item.title}</Text>
              <Text variant="small" color="muted">
                {formatDate(item.created_at)}
              </Text>
            </Card>
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({ item: { width: '100%' } });
