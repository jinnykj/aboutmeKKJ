📄 개인 자기소개 홈페이지 PRD (Portfolio Landing Page)
1. 📌 제품 개요

제품명 (가칭)

GYUJIN LAB / gyujin.dev

목표

“문제 해결형 기획자 + 언어/AI 관심자”로 포지셔닝
동아리 / 프로젝트 / 팀 지원 시 신뢰도 + 방향성 전달

핵심 메시지

기술을 배우는 사람이 아니라, 문제를 해결하기 위해 기술을 사용하는 사람

2. 👤 프로필 정보 (Hero Section)
구성 요소
이름: Gyu Jin Kang (or 강규진)
한 줄 소개 (핵심 카피)

예시:

문제를 정의하고, 기술로 해결하는 기획자

프로필 이미지 (원형)
UI 구성
[프로필 이미지]   Gyu Jin Kang
                 문제를 정의하고, 기술로 해결하는 기획자
                 [Contact 버튼]
인터랙션
Contact 버튼 → 하단 or 모달 연결
스크롤 시 fade-up 애니메이션
3. 🧠 관심사 & 기술 스택
목적

👉 “너가 어떤 방향으로 성장하는 사람인지” 보여주는 핵심 섹션

3-1. 관심사 (Interest)

카테고리화 (카드 형태)

🧠 Linguistics & Language
제스처 언어 / 음운론 / 언어 구조
🤖 AI & Tech
AI 활용 문제 해결 / no-code / SaaS
🌍 Social Impact
문해교육 / 노인 문제 / 업사이클링
👃 Sensory Culture
향 / 감각 / 빅토리아 시대 문화

👉 UI: Tag + Card 조합

3-2. 기술 스택 (Tech Stack)

2단 구조 추천

✔ 현재 사용 가능
Notion / Figma
기본적인 프로그래밍 이해 (C++, 웹 기초)
프로젝트 기획 / UX 설계
✔ 배우는 중 / 관심 기술
Next.js (App Router)
Zod
AI Agent / Vibe Coding
데이터 기반 문제 해결
UI 방식
[Currently Using]
Notion  Figma  C++  UX Design

[Learning / Exploring]
Next.js  AI  SaaS  Data

👉 hover 시 설명 tooltip

4. 🚀 프로젝트 섹션 (핵심)
목적

👉 “말이 아니라 실제로 해본 것”

주요 프로젝트 (카드형)
1. 문해교육 관리 시스템
문제: 수기 + 엑셀로 관리 → 비효율
해결: 통합 관리 프로그램 제작
키워드: #교육 #데이터 #UX
2. 향 기반 봉사 프로젝트
문제: 노인의 체취/환경 문제
해결: 방향제 수업 및 솔루션 탐색
키워드: #사회문제 #감각 #서비스
3. 자산관리 SaaS 기획 (현재)
QR / 감가상각 / 티켓 시스템 포함
키워드: #SaaS #Product #System
UI
[Project Card]
- 제목
- 한 줄 설명
- 태그
- View Detail →

👉 클릭 시 상세 모달 or 페이지

5. ✨ 부가 기능 (핵심 요구사항)
🌗 다크모드 / 라이트모드
기능 설명
우측 상단 토글 버튼
시스템 설정 자동 감지 (prefers-color-scheme)
UX
자연스러운 색상 전환 (300ms transition)
기억 저장 (localStorage)
스타일 가이드
모드   배경   텍스트
Light   #FFFFFF   #111
Dark   #0F172A   #E5E7EB
6. 📬 Contact 섹션
구성
Email
Github / Notion / LinkedIn (선택)
UI
Let’s build something.

[Email]   [Github]
7. 🎨 디자인 가이드
톤 & 무드
스타트업 + 미니멀 + 약간 감성
너무 화려 ❌ → “똑똑해 보이는 디자인”
컬러
Primary: 보라 or 네온 블루 (AI 느낌)
Neutral: Gray scale
Accent: gradient 포인트
폰트
제목: 굵고 깔끔 (Pretendard / Inter)
본문: 가독성 위주
레이아웃
카드 기반
여백 넉넉
한 화면에 한 메시지
8. 🧩 컴포넌트 구조 (개발 기준)
/components
  - Hero
  - InterestCard
  - TechStack
  - ProjectCard
  - ThemeToggle
  - Contact

/app
  - page.tsx
9. 🧠 핵심 차별점

이 사이트는 단순 포폴이 아니라:

👉 “이 사람은 어떤 문제를 풀고 싶은 사람인가?”를 보여주는 구조

🔥 한줄 정리 (피그마용 설명)

문제 해결 중심의 기획자 포트폴리오.
언어학 + AI + 사회문제 관심을 기반으로, 프로젝트 경험과 성장 방향을 직관적으로 보여주는 미니멀한 웹사이트.