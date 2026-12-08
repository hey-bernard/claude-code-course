# CLAUDE.md

한국어 입문자용 Claude Code 인터랙티브 강좌 (GitHub Pages 정적 사이트, 빌드 도구 없음).
작성·업데이트 규칙은 아래 지침 파일을 따른다.

@GUIDELINES.md

## 코드에서 바로 안 보이는 것
- 목차(본문 `#bodyToc`, 사이드바 `#toc`)는 `js/app.js`가 `section.ch`에서 자동 생성한다. 목차 HTML을 직접 쓰지 않는다.
- 타임스탬프 영상은 `js/app.js`의 `VID` 하나로 정해진다. 현재 한국어 더빙판이며 영어 원본과 구간이 같다.
- Releases의 오프라인 단일 파일은 자동으로 갱신되지 않는다. 큰 변경 후에는 새 릴리스가 필요하다.
- 배포는 images, css, js를 먼저, `index.html`은 마지막에 올린다.
- CSS·JS를 바꾸면 `index.html`의 `?v=` 숫자를 올린다. 안 올리면 브라우저 캐시 때문에 옛 JS가 실행된다.
