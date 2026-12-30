import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';

import { ApiError, extractPdfText } from './client';

const MAX_BYTES = 10 * 1024 * 1024;

/** PDF를 골라 텍스트를 돌려준다. 선택을 취소하면 undefined. */
export async function pickPdfText(onPicked: () => void): Promise<string | undefined> {
  const picked = await DocumentPicker.getDocumentAsync({ type: 'application/pdf' });
  if (picked.canceled) return undefined;

  const [asset] = picked.assets;
  if (asset.size && asset.size > MAX_BYTES) {
    throw new ApiError('PDF는 10MB까지 올릴 수 있습니다.');
  }
  onPicked();
  // 웹에서는 브라우저 File이 들어 있고, 앱에서는 파일 경로만 있다.
  return extractPdfText(asset.file ?? new File(asset.uri), asset.name);
}
