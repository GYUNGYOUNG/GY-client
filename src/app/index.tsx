import { router, Stack } from 'expo-router';

import { Button } from '@/components/button';
import { Write } from '@/screens/write';

export default function WriteRoute() {
  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Button label="이전 기록" variant="plain" onPress={() => router.push('/analyses')} />
          ),
        }}
      />
      <Write />
    </>
  );
}
