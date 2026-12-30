import type { Analysis } from './types';

/** 서버 주소가 없을 때 보여 주는 가상의 분석 결과 */
export const sampleAnalysis: Analysis = {
  id: 1,
  title: '예시 자기소개서',
  created_at: '2026-12-30T10:00:00',
  answers: [
    {
      question: '협업을 통해 문제를 해결한 경험을 작성해 주세요.',
      text: '교내 축제 예약 서비스를 만들며 팀원 간 의견 충돌을 겪었습니다. 저는 매일 10분씩 회의를 열어 서로의 진행 상황을 공유하도록 제안했습니다. 맡은 기능은 마감 전 까지 책임지고 완성했습니다. 그 결과 서비스를 성공적으로 출시하게 되어질 수 있었습니다.',
    },
    {
      question: '지원 동기를 작성해 주세요.',
      text: '사용자의 불편을 직접 해결하는 개발자가 되고 싶어 지원했습니다. 축제 예약 서비스를 만들며 사용자의 의견을 듣고 화면을 고치는 일에 보람을 느꼈습니다.',
    },
  ],
  result: {
    answers: [
      {
        sentence_fixes: [
          {
            kind: '띄어쓰기',
            original: '맡은 기능은 마감 전 까지 책임지고 완성했습니다.',
            revised: '맡은 기능은 마감 전까지 책임지고 완성했습니다.',
            reason: "'까지'는 조사이므로 앞말에 붙여 씁니다.",
          },
          {
            kind: '표현',
            original: '그 결과 서비스를 성공적으로 출시하게 되어질 수 있었습니다.',
            revised: '그 결과 서비스를 성공적으로 출시했습니다.',
            reason: '이중 피동을 없애고 능동으로 쓰면 성과가 분명해집니다.',
          },
        ],
        competencies: [
          {
            name: '협업 능력',
            evidence: ['저는 매일 10분씩 회의를 열어 서로의 진행 상황을 공유하도록 제안했습니다.'],
            comment: '갈등을 소통 방식의 개선으로 풀어낸 점이 드러납니다.',
          },
          {
            name: '책임감',
            evidence: ['맡은 기능은 마감 전 까지 책임지고 완성했습니다.'],
            comment: '일정을 지킨 점은 좋지만 맡은 기능이 무엇인지 알기 어렵습니다.',
          },
        ],
        keywords: ['협업', '소통', '책임감', '서비스 개발'],
        specificity: {
          level: '보통',
          comment: '행동은 구체적이지만 팀 규모와 맡은 역할이 빠져 있습니다.',
        },
        problem_solving: {
          level: '보통',
          comment: '해결 방법은 있지만 충돌의 원인이 설명되지 않았습니다.',
        },
        support: { level: '부족', comment: "'성공적으로'를 뒷받침할 수치나 반응이 없습니다." },
        question_fit: {
          level: '충분',
          comment: '협업과 문제 해결이라는 문항의 요구를 모두 다룹니다.',
        },
        repetitions: [],
        improvements: [
          {
            problem: '출시 성과가 추상적입니다.',
            recommendation: '이용자 수나 사용자 의견처럼 확인할 수 있는 결과를 추가하세요.',
            example: '그 결과 축제 당일 [이용자 수]명이 서비스를 이용했습니다.',
          },
        ],
      },
      {
        sentence_fixes: [],
        competencies: [
          {
            name: '사용자 중심 사고',
            evidence: [
              '축제 예약 서비스를 만들며 사용자의 의견을 듣고 화면을 고치는 일에 보람을 느꼈습니다.',
            ],
            comment: '의견을 반영해 개선한 경험이 지원 동기와 자연스럽게 이어집니다.',
          },
        ],
        keywords: ['사용자 경험', '개선'],
        specificity: { level: '부족', comment: '어떤 의견을 듣고 무엇을 고쳤는지 나오지 않습니다.' },
        problem_solving: { level: '보통', comment: '개선 활동은 있으나 과정이 짧게 언급됩니다.' },
        support: { level: '보통', comment: '실제 경험을 근거로 들었지만 결과가 빠져 있습니다.' },
        question_fit: { level: '보통', comment: '이 회사여야 하는 이유가 드러나지 않습니다.' },
        repetitions: [
          {
            content: '축제 예약 서비스 경험이 두 문항에 모두 나옵니다.',
            suggestion: '이 문항에서는 사용자 의견을 반영한 부분만 다루어 초점을 나누세요.',
          },
        ],
        improvements: [
          {
            problem: '회사와의 연결이 약합니다.',
            recommendation: '지원하는 회사의 서비스와 본인의 경험이 만나는 지점을 추가하세요.',
            example: '[회사 서비스]의 [기능]을 사용하며 느낀 점을 바탕으로 기여하고 싶습니다.',
          },
        ],
      },
    ],
    overall: {
      summary:
        '협업 과정과 사용자에 대한 관심이 잘 드러나는 글입니다. 맡은 역할과 성과를 수치로 보완하면 설득력이 높아집니다.',
      strengths: ['갈등을 해결하기 위한 행동이 구체적입니다.', '경험과 지원 동기가 이어집니다.'],
      weaknesses: ['성과를 확인할 수 있는 근거가 부족합니다.', '회사에 지원한 이유가 약합니다.'],
    },
  },
};
