import { useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';

import { getAnalysis } from '@/api/client';
import { Analysis } from '@/screens/analysis';

export default function AnalysisRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const load = useCallback(() => getAnalysis(id), [id]);
  return <Analysis load={load} />;
}
