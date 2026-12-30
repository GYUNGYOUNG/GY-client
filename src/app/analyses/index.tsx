import { Stack } from 'expo-router';

import { History } from '@/screens/history';

export default function HistoryRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '이전 기록' }} />
      <History />
    </>
  );
}
