# ⚡ NEXUS SHORTS PRO v2.0
### 쇼핑 쇼츠 AI 완전 자동화 플랫폼

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite" />
  <img src="https://img.shields.io/badge/AI-Claude%20Sonnet-7C3AED?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Channels-150개-10B981?style=for-the-badge" />
</p>

---

## 🚀 플랫폼 소개

**NEXUS SHORTS PRO**는 1인 쇼핑 크리에이터를 위한 **AI 기반 쇼츠 자동화 플랫폼**입니다.  
전 세계 150개 채널을 실시간 소싱하고, AI가 대본·전략·수익을 자동 생성해 드립니다.

---

## ✨ 주요 기능

| 탭 | 기능 | 설명 |
|---|---|---|
| ⚡ 대시보드 | 종합 현황 | 월 수익, 바이럴 TOP5, 수익 구조 차트 |
| 🌍 글로벌 소싱 | 채널 크롤러 | 전세계 150개 채널 실시간 소싱 + AI 분석 |
| 🔍 아이템 분석 | 바이럴 점수 | 제품 바이럴 잠재력 & 수익 자동 분석 |
| 📝 대본 생성 | AI 카피라이팅 | 훅·스토리·CTA 포함 60초 대본 자동 생성 |
| 🎙️ AI 음성 | 스크립트 최적화 | 타입캐스트/뷰 연동 최적화 분석 |
| 🚀 플랫폼 전략 | 멀티채널 확장 | YouTube·Instagram·TikTok 크로스 전략 |
| 💰 수익 트래커 | 수익 시뮬레이터 | 조회수 기반 쿠팡/알리 수익 자동 계산 |

---

## 🛠️ 기술 스택

```
Frontend : React 18 + Vite 5
AI 엔진  : Claude Sonnet (Anthropic API)
UI 디자인 : Glassmorphism + CSS-in-JS
폰 트    : Noto Sans KR (Google Fonts)
배포 방식 : GitHub Pages / Vercel
```

---

## 💻 로컬 실행

```bash
# 저장소 클론
git clone https://github.com/doryeng/nexus-shorts.git
cd nexus-shorts

# 패키지 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

---

## 🔑 API 설정 (선택)

AI 분석 기능 사용 시 Anthropic API 키가 필요합니다.  
> ⚠️ **CORS 이슈**: Claude API는 서버사이드에서 호출을 권장합니다.  
> 데모 환경에서는 시뮬레이션 모드로 동작합니다.

---

## 💰 수익 모델

- **쿠팡 파트너스**: 6.7% 수수료
- **알리익스프레스**: 13% 수수료
- **AdSense 낙수효과**: 조회수 기반 수익
- **인스타 DM 자동화**: 키워드 → 자동 링크 전송

---

## 📁 디렉토리 구조

```
nexus-shorts/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       # 대시보드 탭
│   │   ├── GlobalSourcing.jsx  # 글로벌 소싱 탭
│   │   ├── ItemAnalysis.jsx    # 아이템 분석 탭
│   │   ├── ScriptGenerator.jsx # 대본 생성 탭
│   │   ├── VoiceStudio.jsx     # AI 음성 탭
│   │   ├── PlatformStrategy.jsx# 플랫폼 전략 탭
│   │   └── RevenueTracker.jsx  # 수익 트래커 탭
│   ├── data/
│   │   └── channels.js         # 150개 채널 데이터
│   ├── styles/
│   │   └── globals.js          # 공통 스타일 토큰
│   ├── App.jsx                 # 루트 컴포넌트
│   ├── main.jsx                # 엔트리포인트
│   └── index.css               # 글로벌 CSS
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🌐 배포

```bash
# 프로덕션 빌드
npm run build

# GitHub Pages 배포
npm run deploy
```

---

## 📄 라이선스

MIT License © 2026 NEXUS SHORTS PRO

---

<p align="center">⚡ Powered by Claude AI · Built for 1인 크리에이터</p>
