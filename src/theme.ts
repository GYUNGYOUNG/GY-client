import { useColorScheme } from 'react-native';

const light = {
  background: '#F5F6F4',
  surface: '#FFFFFF',
  border: '#D9DDD7',
  text: '#1B211D',
  muted: '#5C665F',
  primary: '#1F6047',
  onPrimary: '#FFFFFF',
  good: '#1F6047',
  goodSoft: '#E1EFE7',
  warn: '#805300',
  warnSoft: '#FBEFD3',
  bad: '#A83232',
  badSoft: '#FAE5E3',
};

const dark: Theme = {
  background: '#121613',
  surface: '#1C221E',
  border: '#38413B',
  text: '#ECF0ED',
  muted: '#A5B0A8',
  primary: '#8CD0AF',
  onPrimary: '#0E2A1D',
  good: '#8CD0AF',
  goodSoft: '#1F3A2D',
  warn: '#EBC06D',
  warnSoft: '#3D3118',
  bad: '#F2A19A',
  badSoft: '#452422',
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 };
export const radius = 10;
/** 이 너비부터 내용을 나란히 놓는다. */
export const WIDE = 720;
