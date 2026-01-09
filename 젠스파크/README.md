# SpaceX Logo & Mission Patches Gallery 🚀

우주를 향한 인류의 여정을 담은 SpaceX 로고와 미션 패치의 종합 갤러리

![SpaceX](https://img.shields.io/badge/SpaceX-Missions-00d4ff?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge)

## 📋 프로젝트 소개

SpaceX Logo & Mission Patches Gallery는 SpaceX의 상징적인 로고와 모든 미션의 패치를 한 곳에서 볼 수 있는 인터랙티브 웹 갤러리입니다. 로켓 발사부터 우주 정거장 임무까지, SpaceX의 모든 여정을 시각적으로 탐험할 수 있습니다.

## ✨ 주요 기능

### 1. **SpaceX 로고 전시**
- 고해상도 공식 로고 디스플레이
- 로고 디자인의 의미와 철학 설명
- 2002년부터 현재까지의 로고 히스토리 타임라인
- RO Studio의 디자인 분석

### 2. **미션 패치 갤러리**
- **25+ 실제 미션** 데이터 포함
- **5가지 카테고리**: Starship, Falcon, Crew Dragon, Starlink, Government
- 각 미션의 상세 정보 (날짜, 설명, 타입)

### 3. **인터랙티브 기능**
- ✅ **타입별 필터링**: All, Starship, Falcon, Crew Dragon, Starlink, Government
- 🔍 **실시간 검색**: 미션명과 설명으로 검색
- 📱 **Load More**: 12개씩 점진적 로딩
- 🔎 **상세 모달**: 클릭 시 미션 정보 표시

### 4. **시각적 효과**
- ⭐ **별빛 애니메이션**: 200개의 반짝이는 별
- 🎨 **호버 효과**: 카드 확대 및 오버레이
- 🌈 **타입별 그라디언트**: 각 미션 타입마다 고유 색상
- ⚡ **부드러운 전환**: 모든 인터랙션에 애니메이션

### 5. **통계 섹션**
- 실시간 카운터 애니메이션
- Total Missions: 300+
- Booster Landings: 250+
- Starlink Satellites: 5000+
- Astronauts: 40+

### 6. **이미지 로딩 전략**
- 실제 이미지 URL 우선 로딩
- 로딩 실패 시 **CSS 기반 패치 자동 생성**
- 아름다운 그라디언트와 애니메이션 효과
- 모든 패치가 **반드시 표시**됩니다!

## 🛠 기술 스택

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Grid, Flexbox, Animations, Gradients
- **JavaScript (Vanilla)**: ES6+, DOM Manipulation

### 디자인
- **폰트**: Google Fonts - Inter (300-900 weights)
- **컬러 팔레트**:
  - Primary: `#00d4ff` (사이언 블루)
  - Secondary: `#ff6b00` (주황색)
  - Accent: `#8b5cf6` (보라색)
  - Background: `#000011` (딥 블랙)

### 애니메이션
- CSS Animations (keyframes)
- Intersection Observer API (통계 카운터)
- Transform & Transition effects

## 📂 파일 구조

```
spacex-patches-gallery/
├── index.html              (5.4KB) - 메인 HTML 구조
├── css/
│   └── style.css           (13.2KB) - 모든 스타일 및 애니메이션
├── js/
│   ├── data.js             (9.5KB) - 25+ 미션 데이터
│   └── main.js             (9.8KB) - 메인 로직 및 이벤트
└── README.md               - 프로젝트 문서
```

**총 크기**: ~38KB (매우 가벼움!)

## 🚀 시작하기

### 1. 프로젝트 다운로드
```bash
git clone https://github.com/yourusername/spacex-patches-gallery.git
cd spacex-patches-gallery
```

### 2. 웹사이트 실행
- `index.html` 파일을 브라우저에서 열기
- 또는 로컬 서버 실행:
```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server
```

### 3. 브라우저에서 열기
```
http://localhost:8000
```

## 📖 사용 방법

### 로고 섹션 탐색
1. 스크롤하여 SpaceX 로고 섹션 확인
2. 로고의 의미와 디자인 히스토리 읽기
3. 호버 효과로 상호작용

### 패치 갤러리 사용
1. **필터 선택**: 상단의 타입 버튼 클릭
2. **검색**: 검색창에 미션명 입력
3. **상세 보기**: 패치 카드 클릭하여 모달 열기
4. **더 보기**: "Load More" 버튼으로 추가 패치 로딩

### 키보드 단축키
- `ESC`: 모달 닫기

## 🎨 디자인 특징

### 색상 시스템
```css
:root {
    --primary-color: #00d4ff;    /* 사이언 블루 */
    --secondary-color: #ff6b00;  /* 주황색 */
    --accent-color: #8b5cf6;     /* 보라색 */
    --dark-bg: #000011;          /* 딥 블랙 */
}
```

### 타입별 그라디언트
- **Starship**: Pink to Red `#f093fb → #f5576c`
- **Falcon**: Red to Yellow `#ff6b6b → #feca57`
- **Crew Dragon**: Purple `#667eea → #764ba2`
- **Starlink**: Cyan to Blue `#00d4ff → #0099ff`
- **Government**: Dark Blue `#2c3e50 → #3498db`

### 반응형 브레이크포인트
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 0px - 767px

## 🔧 커스터마이징

### 새로운 미션 추가
`js/data.js` 파일에 미션 객체 추가:

```javascript
{
    id: 26,
    name: "Your Mission Name",
    type: "starship", // or falcon, crew, starlink, government
    date: "2026-01-15",
    description: "Mission description",
    image: "https://your-image-url.com/patch.png",
    fallbackColor: "#f093fb",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
}
```

### 색상 변경
`css/style.css`의 `:root` 변수 수정:

```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
}
```

## 📊 미션 통계

### 포함된 미션 카테고리
- **Starship**: 2개 (Flight 10, Flight 11)
- **Crew Dragon**: 4개 (Crew-10, CRS-33, Axiom-4, NG-23)
- **Falcon 9/Heavy**: 8개 (다양한 페이로드)
- **Starlink**: 8개 (여러 Shell 그룹)
- **Government**: 5개 (NROL, USSF, GPS III)

**총 미션**: 25+

## 🌟 특별 기능

### CSS 패치 자동 생성
이미지 로딩 실패 시 자동으로 아름다운 CSS 패치를 생성합니다:
- 원형 패치 디자인
- 미션명, 타입, 날짜 표시
- 회전하는 점선 링
- 반짝이는 별 효과
- 타입별 그라디언트 배경

### 성능 최적화
- Lazy Loading (12개씩 로딩)
- Debouncing (검색 입력)
- Intersection Observer (통계 카운터)
- CSS Transform (GPU 가속)

## 🐛 문제 해결

### 이미지가 표시되지 않는 경우
- ✅ **해결됨**: CSS 패치가 자동으로 생성됩니다
- 실제 이미지 URL이 작동하지 않아도 항상 패치가 표시됩니다

### 필터가 작동하지 않는 경우
- 브라우저 콘솔 확인
- JavaScript가 활성화되어 있는지 확인

## 📱 브라우저 호환성

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🤝 기여하기

이 프로젝트에 기여하고 싶으시다면:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 제작자

**정작가** (jvisualschool)
- 교수, 디자이너, 일러스트레이터, 작가, 바이브코딩 애호가
- 🌐 Website: [jvisualschool.com](https://www.jvisualschool.com/)
- 📧 Email: jvisualschool@gmail.com
- 💻 GitHub: [@jvisualschool](https://github.com/jvisualschool/)

## 🙏 감사의 말

- **SpaceX**: 놀라운 미션들과 공개 자료
- **NASA**: 우주 탐사 데이터
- **ElonX.net**: 패치 이미지 및 정보
- **Google Fonts**: Inter 폰트

## 📚 참고 자료

- [SpaceX Official](https://www.spacex.com/)
- [SpaceX Patch List](http://www.spacexpatchlist.space/)
- [ElonX Mission Patches](https://www.elonx.net/spacex-mission-patches/)
- [NASA Human Spaceflight](https://www.nasa.gov/gallery/human-spaceflight-mission-patches/)

## 🔮 향후 계획

- [ ] 더 많은 미션 추가 (Falcon 1, Dragon 1)
- [ ] 미션 타임라인 뷰
- [ ] 3D 패치 뷰어
- [ ] 패치 다운로드 기능
- [ ] 다국어 지원
- [ ] 다크/라이트 테마 토글

---

**Made with 🚀 and ❤️ by 정작가**

*"To make life multiplanetary" - Elon Musk*