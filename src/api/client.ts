import { sampleAnalysis } from './sample';
import type { Analysis, AnalysisSummary, NewAnalysis } from './types';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '');

/** 서버 주소가 없으면 예시 데이터로 화면만 동작한다. */
export const isSampleMode = !BASE_URL;

const DEFAULT_TIMEOUT = 30_000;
/** 서버가 AI 응답을 기다리는 시간(최대 약 200초)보다 길어야 한다. */
const ANALYZE_TIMEOUT = 220_000;

/** message를 화면에 그대로 보여 줄 수 있는 오류 */
export class ApiError extends Error {}

async function request(path: string, init?: RequestInit, timeout = DEFAULT_TIMEOUT) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(`${BASE_URL}${path}`, { ...init, signal: controller.signal });
    const body = await response.text();
    if (!response.ok) throw new ApiError(errorDetail(body) ?? '서버에서 오류가 발생했습니다.');
    return body ? JSON.parse(body) : undefined;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (controller.signal.aborted) {
      throw new ApiError('응답이 너무 늦어지고 있습니다. 잠시 후 다시 시도해 주세요.');
    }
    throw new ApiError('서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  } finally {
    clearTimeout(timer);
  }
}

function errorDetail(body: string): string | undefined {
  try {
    const { detail } = JSON.parse(body);
    return typeof detail === 'string' ? detail : undefined;
  } catch {
    return undefined;
  }
}

let sampleDeleted = false;

export async function createAnalysis(input: NewAnalysis): Promise<Analysis> {
  if (isSampleMode) {
    sampleDeleted = false;
    return sampleAnalysis;
  }
  return request(
    '/api/analyses',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    },
    ANALYZE_TIMEOUT,
  );
}

export async function listAnalyses(): Promise<AnalysisSummary[]> {
  if (isSampleMode) return sampleDeleted ? [] : [sampleAnalysis];
  return request('/api/analyses');
}

export async function getAnalysis(id: string): Promise<Analysis> {
  if (isSampleMode) {
    if (sampleDeleted || id !== String(sampleAnalysis.id)) {
      throw new ApiError('분석 기록을 찾을 수 없습니다.');
    }
    return sampleAnalysis;
  }
  return request(`/api/analyses/${encodeURIComponent(id)}`);
}

export async function deleteAnalysis(id: number): Promise<void> {
  if (isSampleMode) {
    sampleDeleted = true;
    return;
  }
  await request(`/api/analyses/${id}`, { method: 'DELETE' });
}

export async function extractPdfText(file: Blob, name: string): Promise<string> {
  if (isSampleMode) throw new ApiError('PDF 불러오기는 서버를 연결한 뒤 사용할 수 있습니다.');
  const form = new FormData();
  form.append('file', file, name);
  const { text } = await request('/api/pdf-text', { method: 'POST', body: form });
  return text;
}
