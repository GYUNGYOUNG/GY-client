import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { isSampleMode } from '@/api/client';
import { space } from '@/theme';

import { Notice } from './notice';

export function Screen({ children }: PropsWithChildren) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.scroll, { paddingBottom: space.xl + insets.bottom }]}
    >
      <View style={styles.content}>
        {isSampleMode && (
          <Notice tone="warn" message="서버가 연결되지 않아 예시 데이터를 보여 주고 있습니다." />
        )}
        {children}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: space.md, alignItems: 'center' },
  content: { width: '100%', maxWidth: 960, gap: space.md },
});
