/** 공백 포함·제외 글자 수. 줄바꿈은 공백 한 글자로 센다. */
export function countChars(text: string) {
  const normalized = text.replace(/\r\n/g, '\n');
  return {
    withSpaces: [...normalized].length,
    withoutSpaces: [...normalized.replace(/\s/g, '')].length,
  };
}

export function formatDate(iso: string) {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
