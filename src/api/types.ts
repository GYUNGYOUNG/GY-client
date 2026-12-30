export type Answer = { question: string; text: string };

export type SentenceFix = {
  kind: '맞춤법' | '띄어쓰기' | '표현';
  original: string;
  revised: string;
  reason: string;
};

export type Competency = { name: string; evidence: string[]; comment: string };

export type Check = { level: '충분' | '보통' | '부족'; comment: string };

export type AnswerAnalysis = {
  sentence_fixes: SentenceFix[];
  competencies: Competency[];
  keywords: string[];
  specificity: Check;
  problem_solving: Check;
  support: Check;
  question_fit: Check;
  repetitions: { content: string; suggestion: string }[];
  improvements: { problem: string; recommendation: string; example: string }[];
};

export type AnalysisSummary = { id: number; title: string; created_at: string };

export type Analysis = AnalysisSummary & {
  answers: Answer[];
  result: {
    /** answers와 같은 순서, 같은 개수 */
    answers: AnswerAnalysis[];
    overall: { summary: string; strengths: string[]; weaknesses: string[] };
  };
};

export type NewAnalysis = { title: string; answers: Answer[] };
