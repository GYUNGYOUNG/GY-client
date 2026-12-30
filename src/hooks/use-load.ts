import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

type State<T> = { data?: T; error?: string };

/** 화면이 보일 때마다 불러온다. load는 렌더링마다 바뀌지 않아야 한다. */
export function useLoad<T>(load: () => Promise<T>) {
  const [state, setState] = useState<State<T>>({});

  const reload = useCallback(() => {
    let active = true;
    load().then(
      (data) => active && setState({ data }),
      (error: Error) => active && setState({ error: error.message }),
    );
    return () => {
      active = false;
    };
  }, [load]);

  useFocusEffect(reload);

  const retry = () => {
    setState({});
    reload();
  };
  return { ...state, retry };
}
