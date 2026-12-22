# vqrio27.github.io
Official website of VQRIO27 DevLab

## V0.1.0

HTML5, CSS3, Vanilla JavaScript로 구성한 한국어·영어 정적 홈페이지입니다.
프로젝트 루트에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행한 뒤
`http://127.0.0.1:8000/`을 여세요. 별도 빌드나 패키지 설치는 필요하지 않습니다.

- `index.html` — 시맨틱 페이지 구조, 기본 한국어 콘텐츠 및 영어 번역
- `styles.css` — 색상, 타이포그래피, 반응형 배치
- `main.js` — 언어 선택, 모바일 메뉴

새 콘텐츠는 해당 섹션에 한국어 원문과 `data-en` 영어 번역을 함께 작성합니다.
GitHub Pages에서 루트의 `index.html`을 정적 진입점으로 사용할 수 있습니다.
