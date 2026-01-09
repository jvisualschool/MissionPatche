## Spaceflight Mission Patches Gallery

우주 발사 미션 패치(엠블럼)를 한눈에 볼 수 있는 **SpaceX / NASA 감성 갤러리**입니다.  
실시간 SpaceX API 데이터를 기반으로, 커스텀 패치와 멋진 스피어 애니메이션 배경을 더해 만든 개인 프로젝트입니다.

**[🚀 실시간 데모 보기](https://jvisualschool.github.io/MissionPatche/)**

---

## 주요 화면 (Screenshots)

| ![Main Screen 1](./screenshot/screenshot_1.png) | ![Main Screen 2](./screenshot/screenshot_2.png) |
| :---: | :---: |
| 메인 갤러리 화면 | 사이드바 및 필터 |
| ![Stats Screen](./screenshot/screenshot_3.png) | ![Modal Screen](./screenshot/screenshot_4.png) |
| 통계 섹션 | 스플래시 정보 모달 |

---

## 주요 특징

- **실시간 SpaceX Launch 데이터**
  - `https://api.spacexdata.com/v4/launches` 에서 미션 정보를 가져와 최신 순으로 정렬
  - 일부 미션은 `src/data/patchOverrides.json`, `src/data/customMissions.json` 으로 패치/보강

- **인터랙티브 패치 갤러리**
  - 카드 그리드로 미션 패치(이미지)를 표시
  - 이미지가 깨지는 패치는 자동으로 숨김 처리
  - 이미지가 없는 미션은 텍스트 기반 패치(`CSSPatchFallback`)로 대체

- **카테고리 & 검색**
  - 상단 필터: `All / Starship / Falcon / Crew / Starlink / Government`
  - 검색창으로 미션 이름·설명 텍스트 검색
  - IntersectionObserver 를 이용한 **무한 스크롤**(스크롤 시 자동으로 더 로드)

- **스피어 애니메이션 배경**
  - `Stars` 컴포넌트에서 캔버스로 구현한 3D 스피어 그리드 애니메이션
  - 화면 크기에 맞춰 반응형으로 렌더링되어, 타이틀/통계 섹션 뒤에서 은은하게 회전

- **통계 섹션**
  - 전체 발사 수, Starship, Falcon, Crew, Starlink, Government 등 카테고리별 갯수 표시

- **스플래시 모달 & 메타 정보**
  - 좌측 상단 **루시드 로켓 아이콘** 클릭 시 스플래시 모달 열림
  - 모달에 16:9 스플래시 이미지(`public/splash.jpg`)와 함께
    - 앱 이름
    - Tech Stack: React · Vite · JavaScript
    - API: SpaceX API (v4)
    - Developer: **Jinho Jung** (메일 링크: `jvisualschool@gmail.com`)
    - Year: 2026

- **우측 상단 Tech Stack 배지**
  - React / Vite / JavaScript / SpaceX API 각각 공식 문서로 연결되는 작은 pill 배지

---

## 기술 스택

- **Frontend**
  - React 18
  - Vite 5
  - lucide-react (아이콘)
  - framer-motion (애니메이션 – 추후 확장 가능)

- **스타일링**
  - 커스텀 CSS (`src/index.css`)
  - 일부 Tailwind base/reset 사용(프로젝트 템플릿 기본값)

- **데이터**
  - SpaceX API v4
  - 로컬 JSON 데이터: `src/data/customMissions.json`, `src/data/patchOverrides.json`

---

## 프로젝트 구조 (요약)

```text
src/
  App.jsx                 # 앱 메인 로직, 필터/검색/무한 스크롤/모달 관리
  main.jsx                # React 진입점
  index.css               # 전체 UI 스타일
  components/
    Stars.jsx             # 스피어 애니메이션 배경
    StatsSection.jsx      # 통계 카드
    PatchCard.jsx         # 개별 패치 카드
    CSSPatchFallback.jsx  # 이미지 없는 패치용 텍스트 카드
    PatchManager.jsx      # (관리용 기능 – 필요 시 확장)
    ...
  data/
    customMissions.json   # 커스텀 미션 데이터
    patchOverrides.json   # 특정 미션의 패치 이미지 교체용 매핑
public/
  splash.jpg              # 스플래시 모달에서 사용하는 16:9 이미지
```

---

## 로컬 실행 방법

사전 조건:
- Node.js 18+ 권장

```bash
# 1. 의존성 설치
cd /Users/jinhojung/Desktop/spaceX-Patch
npm install

# 2. 개발 서버 실행
npm run dev
```

이후 브라우저에서 아래 주소로 접속합니다.

- `http://localhost:5173/`

---

## 빌드 & 배포

```bash
# 프로덕션 빌드
npm run build

# 로컬 빌드 결과 미리보기
npm run preview
```

빌드 산출물은 `dist/` 폴더에 생성되며, 정적 호스팅(예: Netlify, Vercel, GitHub Pages 등)에 올려서 사용할 수 있습니다.

---

## 커스터마이징 포인트

- **스플래시 이미지 교체**
  - `public/splash.jpg` 파일을 원하는 16:9 이미지로 교체하면, 모달 디자인만 유지한 채 손쉽게 브랜딩 변경 가능

- **카테고리 로직 수정**
  - `App.jsx` 의 `checkCategory` 함수 안에서 각 카테고리 조건을 바꾸면
    - 예: Starlink / Government 기준, Falcon 필터의 포함/제외 조건 등을 원하는 대로 조정 가능

- **스타일 튜닝**
  - 카드 크기, 통계 카드, 스피어 배경 강도 등은 대부분 `src/index.css` 내에서 수치(패딩, 폰트 크기, border 등)를 조정해 변경할 수 있습니다.

---

## 라이선스 / 크레딧

- **데이터 출처**: SpaceX API (비공식 커뮤니티 API – `https://github.com/r-spacex/SpaceX-API`)
- **개발**: Jinho Jung (`jvisualschool@gmail.com`)

