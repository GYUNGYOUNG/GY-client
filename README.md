# AI 자기소개서 분석기 (클라이언트)

자기소개서를 문항별로 입력하면 AI가 분석한 문장 개선안, 핵심 역량과 근거 문장, 보완할 점을 보여 주는 앱입니다.
웹과 Android·iOS를 하나의 코드로 지원합니다. AI 분석, PDF 텍스트 추출, 기록 저장은 [GY-server](https://github.com/GYUNGYOUNG/GY-server)가 맡습니다.

| 데스크톱 | 모바일 |
| --- | --- |
| ![데스크톱 분석 결과](docs/screenshots/desktop-result.png) | ![모바일 분석 결과](docs/screenshots/mobile-result.png) |

## 기능

- 문항별 직접 입력(최대 10개), PDF 불러오기, 글자 수 계산
- 맞춤법·띄어쓰기·표현 수정 전후 비교
- 핵심 역량과 원문 근거 문장, 키워드
- 구체성, 문제 해결 과정, 근거, 문항 충족 여부 평가와 반복 내용 표시
- 개선 방향과 예시 문장, 종합 피드백
- 이전 분석 기록 조회와 삭제
- 라이트·다크 모드

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| 프레임워크 | Expo SDK 58, React Native, React Native Web |
| 언어 | TypeScript |
| 화면 이동 | Expo Router |
| 파일 선택 | expo-document-picker, expo-file-system |
| 코드 검사 | ESLint, TypeScript |

## 실행

Node.js가 필요합니다.

```bash
npm install
cp .env.example .env
npm run web        # 웹: http://localhost:8081
npm start          # 휴대폰: Expo Go로 QR 코드 스캔
```

`.env`의 `EXPO_PUBLIC_API_URL`에 서버 주소를 적습니다. 값을 바꾸면 앱을 다시 시작하세요.

- **서버 없이 화면만 볼 때:** 값을 비워 두면 예시 데이터로 동작합니다.
- **휴대폰에서 볼 때:** `localhost` 대신 PC의 IP 주소를 적고, GY-server를 `--host 0.0.0.0`으로 실행하세요.
- **웹 주소가 `http://localhost:8081`이 아닐 때:** GY-server의 `CORS_ORIGINS`에 그 주소를 추가하세요.

## 서버 API

| 요청 | 용도 |
| --- | --- |
| `POST /api/analyses` | 분석 요청과 저장 |
| `GET /api/analyses` | 기록 목록 |
| `GET /api/analyses/{id}` | 분석 결과 |
| `DELETE /api/analyses/{id}` | 기록 삭제 |
| `POST /api/pdf-text` | PDF 텍스트 추출 |

응답 형식은 [`src/api/types.ts`](src/api/types.ts)에 있습니다.

## 폴더 구조

```
src/
├── app/          # 주소별 화면 연결 (Expo Router)
├── screens/      # 입력, 결과, 기록 화면
├── components/   # 공통 컴포넌트
├── api/          # 서버 호출, 타입, 예시 데이터
├── hooks/
├── theme.ts      # 색상과 간격
└── utils.ts
```

## 검사

```bash
npm run typecheck
npm run lint
```
