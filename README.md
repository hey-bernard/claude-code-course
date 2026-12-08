# Claude Code 완전 정복: AI 에이전트 팀 만들기 입문 강좌

> **이 자료로 배우는 것:** Claude Code를 내 프로젝트에 맞게 설정하고, AI 에이전트에게 일을 나눠 맡기는 법
>
> Anthropic Claude Code 팀 Lydia Hallie의 워크숍(64분 편집본)을 입문자 눈높이로 다시 풀어 쓴 **인터랙티브 HTML 강좌**입니다.

**강좌 바로 보기: https://hey-bernard.github.io/claude-code-course/**

| 강의 정보 | |
| --- | --- |
| 원 강의 | Lydia Hallie, "Claude Code Deep Dive" 라이브 워크숍 · **2026년 4월 21일** · [Frontend Masters](https://frontendmasters.com/workshops/advanced-claude-code/) |
| 정식 강좌 | [Master.dev 무료 강좌 "Claude Code"](https://master.dev/courses/claude-code) (16개 레슨, 약 1시간 56분, 2026년 5월 공개) |
| 따라가는 영상 | **[한국어 더빙판](https://youtu.be/f2hQD7dil2s)** (64분 22초, 2026.10.06 게시) · [영어 원본 편집본](https://youtu.be/-hc8B8WA8MA) (2026.10.01 게시) |
| 추가 자료 (11장) | Lydia Hallie, ["Rethinking Claude Code Best Practices"](https://youtu.be/vlfCjWuv4es) · **2026년 11월 11일** · AI Engineer CODE 2026 ([공식 요약](https://ai.engineer/code/2026/talks/lydia-hallie)) |
| 버전 | 녹화 당시 Claude Code v2.1.116 → **2026년 12월 7일, v2.1.337** 공식 문서 기준으로 보강 |

- 본문의 `▶ 시각` 버튼은 한국어 더빙판으로 연결됩니다. 더빙판은 원본과 길이, 구간이 같아 시각이 그대로 맞습니다.
- YouTube 영상 설명에는 원 강의 출처가 없지만, 강사 본인, 진행자 호칭("Mark"), 첫 인사("이 강좌를 만든 이유는…"), 다루는 순서가 Master.dev 강좌와 일치해 그 워크숍의 편집본으로 판단했습니다.
- 형식: 웹 버전은 `index.html` + CSS/JS/이미지 분리 구조 / 오프라인 버전은 [Releases](https://github.com/hey-bernard/claude-code-course/releases/latest)의 단일 HTML 파일
- 콘텐츠 작성·업데이트 규칙: [GUIDELINES.md](GUIDELINES.md)

---

## 이 강좌의 특징

| 특징 | 설명 |
| --- | --- |
| 장별 분할 구조 | 14개 장. 첫 화면의 본문 목차, 왼쪽 목차, 키보드 ←/→로 이동. 주소 끝에 `#ch8`처럼 붙이면 해당 장으로 바로 이동 |
| 영상 장면 캡처 | 워크숍 영상 22장 + 추가 발표 16장. 클릭하면 크게 보기 |
| 타임스탬프 링크 | 본문 곳곳의 `▶ 33:10` 버튼을 누르면 한국어 더빙 영상의 그 지점이 열림 (11장의 파란 버튼은 추가 발표 영상) |
| 모션 그래픽 | 에이전틱 루프, 컨텍스트 시뮬레이터, 스킬 로딩, 훅 생명주기, 서브에이전트 위임, 에이전트 팀 메시지 흐름, 정신 모델 비교, 5가지 일의 이동, 안전장치 통과, 훅 종료 코드, 오케스트레이터 등 직접 조작하는 애니메이션 |
| 확인 퀴즈 | 장별 미니 퀴즈와 최종 퀴즈 총 18문제, 해설 포함 |
| 최신 업데이트 표시 | 영상 이후 달라진 내용을 보라색 "최신 업데이트" 박스 19곳에 표시. 마지막 장에 변경 총정리 |

---


## 누구를 위한 강좌인가요?

**Claude Code를 설치해서 조금 써 본 입문 후반~중급 개발자**에게 가장 잘 맞습니다. 사이트 0장의 "내 수준에 맞는 읽는 순서"에서 수준을 고르면 먼저 읽을 장이 강조됩니다.

| 장 | 난이도 |
|---|---|
| 0~3 (시작하기, CLAUDE.md, 컨텍스트, Plan Mode) | 입문 |
| 4~5 (Skills, 숨은 명령어) | 입문~중급 |
| 6~8 (Hooks, Plugins, Subagents) | 중급 |
| 9~10 (Agent Teams, SDK) | 중급~고급 |
| 11 (자리를 비워도 되는 세팅) | 고급 |
| 12~13 (총정리와 퀴즈, 최신 변경) | 전체 |

**준비물:** Claude 유료 계정(Pro 이상 또는 Console), Claude Code 설치, 터미널 기본기. git 기초, GitHub 계정이 있으면 좋습니다.

**버전 확인:** 이 강좌는 Claude Code v2.1.337 기준입니다. 내 버전은 `claude --version`, 최신 배포 버전은 [공식 변경 기록](https://code.claude.com/docs/en/changelog)이나 [GitHub Releases](https://github.com/anthropics/claude-code/releases)에서 확인하세요. 사이트 0장에서는 npm의 latest, stable, next 버전을 실시간으로 보여 줍니다.

## 목차와 장별 요약

### 0. 시작하기: 강좌 소개와 에이전틱 루프 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch0))
- 강사 Lydia는 Vercel, Bun을 거쳐 Anthropic Claude Code 팀에 합류. 기능 사용법보다 **뒤에서 무슨 일이 일어나는지에 대한 정신 모델**을 주는 것이 목표.
- Claude Code는 단순한 CLI가 아니라 터미널, IDE, 데스크톱 앱, 웹에서 쓰는 **에이전트**.
- 핵심 개념 **에이전틱 루프**: 사용자 프롬프트 → 모델이 도구 호출 → Claude Code(하네스)가 내 PC에서 실행 → 결과가 messages 배열(컨텍스트)에 추가 → 반복 → 텍스트로 답하면 종료.
- 강사가 말한 **정신 모델(mental model)** 에 주석과 모션 그래픽 추가: "속에서 어떻게 돌아가는지에 대한 머릿속 작동 지도". 명령어를 외우는 것과의 차이를 상황별로 비교.
- 앞으로 배울 모든 기능은 "이 루프를 더 적은 도구 호출로, 더 깨끗한 컨텍스트로" 돌리기 위한 장치.

### 1. CLAUDE.md: 프로젝트 안내서 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch1))
- `/init`으로 코드베이스를 분석해 자동 생성. 답이 이미 코드에 있으므로 Sonnet으로 충분.
- 기준: **프롬프트에서 같은 말을 반복하고 있다면 CLAUDE.md에.** 모델이 헤매며 쓰는 도구 호출을 줄여 줌.
- 파일 전체가 매번 컨텍스트에 들어가므로 짧게. 강사의 관리법은 "빼보고, 넘어지는 곳만 다시 넣기".
- 계층 구조: `~/.claude/CLAUDE.md`(전역) → 프로젝트 루트 → 하위 폴더(해당 폴더 파일을 다룰 때 로드).
- **최신:** 파일당 200줄 이하 권장, `CLAUDE.local.md`(개인용), `.claude/rules/`(경로별 규칙), AGENTS.md 지원, 자동 메모리(MEMORY.md), `/doctor prompt-audit`.

### 2. 컨텍스트 윈도우 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch2))
- `/context`로 시스템 프롬프트, 도구, 스킬, 메시지가 각각 몇 토큰을 쓰는지 확인 (영상: 1M 중 21.5k).
- 시스템 프롬프트는 바꿀 수 없음. 비대한 CLAUDE.md, 직접 읽은 파일 결과가 컨텍스트를 빠르게 채움.
- 시뮬레이터로 "파일 30개 직접 읽기"와 "서브에이전트에 위임"의 차이를 비교.
- **최신:** `/context` 최적화 제안, `/skills`에서 토큰 순 정렬, `/btw`로 기록에 남지 않는 곁가지 질문.

### 3. Plan Mode와 검증 루프 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch3))
- Claude를 동료처럼: 구현 전에 계획을 묻고, 개발자는 **리뷰어이자 PM** 역할.
- **검증을 루프 안에:** "예쁘게 만들어줘" 대신 목표 디자인 이미지나 테스트 같은 정답지를 줄 것.
- 데모: 밋밋한 칸반 앱 → Claude Design으로 디자인 → 스크린샷을 주고 계획 요청 → Claude가 새 필드, API까지 찾아냄.
- **최신:** 승인 전 편집 차단, `/plan` 명령, Shift+Tab 순환(auto → manual → accept edits → plan), auto 모드가 기본, `opusplan` 별칭.

### 4. Skills: 반복 작업을 패키지로 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch4))
- 스킬 = 여러 단계 절차를 담은 마크다운(`.claude/skills/이름/SKILL.md`), 일종의 "포장된 프롬프트". 슬래시 명령과 통합됨.
- **점진적 공개:** 평소엔 이름과 설명만 컨텍스트에, 실제로 쓸 때만 본문 로드. 그래서 **description이 가장 중요.**
- front matter: `model`, `disable-model-invocation`(사람만 실행), `user-invocable: false`(모델만 실행), `$ARGUMENTS`, `context: fork`, `hooks`, `effort` 등.
- `` !`명령` ``으로 실행 전 동적 컨텍스트 주입 (보안 주의). skill-creator로 스킬 유무 비교 평가(eval).
- "프롬프트 엔지니어링에서 스킬 엔지니어링으로."
- **최신:** skill-creator는 플러그인으로 설치, 스킬 변경 자동 감지(`/reload-skills`), `allowed-tools`는 제한이 아닌 **사전 승인**(제한은 `disallowed-tools`), `model`은 `/이름`으로 실행할 때만 적용, 새 필드 `paths`, `arguments`, `background`, `shell`, 기본 탑재 `/code-review` 등.

### 5. 숨은 꿀팁 명령어 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch5))
- `/insights`(내 사용 성적표 HTML), `/powerup`(대화형 입문 가이드), `@파일`(파일을 바로 첨부해 도구 호출 절약).
- 회사는 관리형 설정으로 effort 상한 등을 통제 가능.
- **최신:** `/doctor`, `/btw`, `/effort`, `/code-review`, `/security-review`, `/tasks`, `/usage`, `/team-onboarding`, `/loop`, `/release-notes`.

### 6. Hooks: 정해진 순간에 반드시 실행 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch6))
- 에이전트 생명주기의 특정 시점에 내 로직을 **무조건** 실행 (모델 판단과 무관).
- 주요 이벤트: SessionStart, UserPromptSubmit, **PreToolUse**(실행 직전, 차단 가능), PermissionRequest, **PostToolUse**(성공 후, 린트나 타입 체크), Stop, PreCompact, SessionEnd.
- 데모: `settings.json`의 PostToolUse에 `Edit|Write` 매처로 `bun run typecheck`.
- **최신:** 핸들러 5종(command, http, mcp_tool, prompt, agent), `if` 조건 필드, `exit 2`로 차단, 새 이벤트(PostToolUseFailure, PermissionDenied, TaskCompleted, TeammateIdle 등), 플러그인 mod.

### 7. Plugins: 팀과 공유하는 패키지 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch7))
- 스킬, 훅, 에이전트, MCP를 `.claude-plugin/plugin.json` 매니페스트와 함께 묶어 배포.
- 스킬만 공유할 땐 `npx skills add` 같은 업계 공용 도구도 가능.
- **최신:** `/plugin` Discover 탭, 공식 마켓플레이스 자동 추가, git 주소로 설치, 자체 마켓플레이스(`marketplace.json`), 설치 범위(User/Project/Local), Context cost 표시, 보안 검토 권장.

### 8. Subagents: 곁가지 일은 위임하고 결과만 받기 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch8))
- 별도 컨텍스트, 도구, 시스템 프롬프트를 가진 독립 루프. 중간 과정은 메인에 쌓이지 않고 **결과만** 돌아옴. 병렬 실행 가능.
- 직접 만들기: `.claude/agents/이름.md` (description, tools, model 등). `@에이전트`로 직접 호출하거나 description 기준 자동 호출.
- 주의: 거의 처음부터 시작해 캐시가 없으므로 **토큰을 많이 씀**. 작업에 맞는 모델을 지정하고 description을 너무 넓게 쓰지 말 것.
- **최신:** `/agents`는 안내만 출력(Claude에게 생성 요청), Explore는 Haiku가 아닌 대화 중인 모델을 따라감, 기본 백그라운드 실행, `/subtask`(대화를 물려받는 fork, 캐시 공유로 저렴), 중첩 서브에이전트 3단계, 서브에이전트 간 메시지, 설정 필드는 camelCase.

### 9. Agent Teams: 서로 대화하는 에이전트 팀 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch9))
- 서브에이전트와 달리 **팀원끼리 직접 메시지를 주고받고**, 팀 리드가 만든 **공유 작업 목록**으로 조율.
- 파일 정의 없이 "N명의 팀으로 해줘"로 즉석 생성. 토큰을 가장 많이 쓰므로 대부분은 서브에이전트로 충분.
- 검증 방법: 정확한 계획, 공유 작업 목록 검토, 이미지나 테스트 같은 검증 수단.
- **최신:** 여전히 **실험 기능**이라 `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` 설정 필요. TaskCompleted, TeammateIdle 훅으로 품질 게이트, 팀원과 직접 대화, 세션당 1팀 등 한계.

### 10. Agent SDK와 마음가짐 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch10))
- Agent SDK: Claude Code의 런타임을 코드로 사용 (Cowork도 SDK 기반).
- 계획 팁: "AskUserQuestion 도구로 나를 철저히 인터뷰해줘. 엣지 케이스도 생각해줘."
- 모델은 동료: Opus는 시니어 스태프 엔지니어, Haiku는 반복 업무에 강한 인턴. 새 모델이 나오면 설정을 재점검.
- 가장 중요한 태도: 정답 대신 **직접 써보며 직관을 쌓기.**
- **최신:** 모델 라인업 Fable 5.2(가장 어렵고 긴 작업), Opus 5.5, Sonnet 5.5, Haiku 5.5. 기본 effort는 medium.

### 11. 자리를 비워도 되는 세팅: 2026.11 모범 사례 재고찰 (추가 자료) ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch11))
- 출처: Lydia Hallie, "Rethinking Claude Code Best Practices" (2026-11-11, AI Engineer CODE 2026). 발표 화면 캡처 16장, 근거는 공식 문서와 대조.
- 핵심: 사람이 루프 안에서 하던 5가지 일(방향 잡기, 승인, 거절, 완료 확인, 세션 시작)은 사라지지 않고 **모델, 하네스, 환경으로 옮겨 감**.
- CLAUDE.md에는 **코드에서 안 보이는 것만**. 예전 모델용 강조 문구는 빼고 `/doctor prompt-audit`로 점검.
- 안전: auto 모드 분류기(위험 명령 89% 차단, 사람 14%) → 그래도 되돌릴 수 없는 일은 **deny 규칙** → 실행 중 닿는 곳은 **샌드박스**(Windows는 WSL2 필요) → 가장 확실한 건 **클라우드 세션**.
- 검증: 통과/실패가 나오는 확인 지점, 훅 세 지점(PostToolUse, TaskCompleted, Stop), **exit 2여야 Claude가 고치러 돌아감**.
- 여러 세션: CI 자동 수정, 위험도별 리뷰 인원, 오케스트레이터(Claude Code Projects, 공개 베타)와 역할별 모델(Fable, Opus 5.5).
- **최신 버전 검증(2026-12-08, v2.1.337 기준):** auto 모드 검사가 서버 측 검토로 이동 중, `/auto-mode-setup`으로 설정 초안 작성(autoMode는 사용자 설정에서만 읽음), deny 규칙은 v2.1.325 이상 권장, `/autofix-pr`, Projects의 Coordinator/Threads 모델 설정.

### 12. 총정리와 퀴즈 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch12))
- 기능별 비교표 (정의, 쓸 때, 위치, 컨텍스트 비용), 상황별 기능 추천 도우미, 최종 퀴즈.

### 13. 최신 변경 총정리 ([바로가기](https://hey-bernard.github.io/claude-code-course/#ch13))
- 영상(v2.1.116)과 현재(v2.1.337)를 비교한 "따라 하다 막힐 수 있는 변경" 표와 새 기능 모음.

---

## 한눈에 보는 기능 선택 가이드

| 이런 상황이라면 | 이 기능 |
| --- | --- |
| 매번 같은 프로젝트 설명을 반복한다 | CLAUDE.md (또는 경로별 `.claude/rules/`) |
| 여러 단계 작업을 자주 반복한다 | Skills |
| 어떤 규칙이 반드시 지켜져야 한다 | Hooks |
| 곁가지 작업 때문에 대화가 지저분해진다 | Subagents, `/subtask` |
| 내 설정을 팀 전체에 나눠주고 싶다 | Plugins |
| 역할이 다른 여러 AI가 협업해야 한다 | Agent Teams (실험 기능) |
| 결과물이 의도와 자꾸 다르다 | Plan Mode + 검증 루프 |
| 긴 일을 맡기고 자리를 비우고 싶다 | auto 모드 + 확인 지점(훅 exit 2, CI) + 클라우드 세션 (11장) |
| 절대 일어나면 안 되는 일이 있다 | deny 규칙, 샌드박스 (11장) |

## 영상 이후 꼭 알아야 할 변경 (v2.1.116 → v2.1.337)

| 항목 | 영상 당시 | 지금 |
| --- | --- | --- |
| Agent Teams | "팀을 써줘"라고 말하면 됨 | 실험 기능, 환경변수로 켜야 함 |
| `/agents` | 대화형 생성 마법사 | 안내만 출력, Claude에게 생성 요청 |
| skill-creator | 내장으로 소개 | 공식 마켓플레이스 플러그인 |
| 새 스킬 반영 | `/reload-plugins` | 자동 감지, 안 되면 `/reload-skills` |
| 스킬 `allowed-tools` | "나머지 도구 차단"으로 설명 | 사전 승인 (차단은 `disallowed-tools`) |
| Explore 에이전트 | Haiku | 대화 중인 모델을 따름 |
| Plan Mode | 프롬프트 문구 추가 | 승인 전 편집 차단, `/plan` |
| 최신 모델 | Opus 4.7, Sonnet 4.6 | Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 |
| CLAUDE.md에 넣을 것 | 반복해서 말하는 것 | 그중 코드에서 안 보이는 것만 (2026.11 발표) |
| 확인용 훅 실패 | 다루지 않음 | Stop, TaskCompleted 훅은 exit 2여야 다시 작업 |
| 여러 세션 지휘 | Agent Teams | Projects (공개 베타) 추가 |

## 사용 방법

- **웹:** https://hey-bernard.github.io/claude-code-course/
- **오프라인 (파일 하나):** [Releases](https://github.com/hey-bernard/claude-code-course/releases/latest)에서 `claude-code-course-offline.html`을 내려받아 더블클릭
- **로컬 (저장소 그대로):** 저장소를 내려받아(Code → Download ZIP) 폴더 구조를 유지한 채 `index.html` 열기
- 키보드 ←/→로 장 이동, 이미지 클릭 시 확대, 코드 블록에 복사 버튼

## 저장소 구조

```
claude-code-course/
├── index.html        # 본문 (약 110KB): 14개 장, 퀴즈 18문제
├── css/style.css     # 디자인
├── js/app.js         # 장 이동, 모션 그래픽, 퀴즈 동작
└── images/           # f_*.jpg 워크숍 캡처 22장, g_*.jpg 추가 발표 캡처 16장 (해당 장을 열 때만 로딩)
```

- 글을 고칠 때는 `index.html`, 디자인은 `css/style.css`, 동작은 `js/app.js`만 수정하면 됩니다. 커밋 후 1~2분 뒤 사이트에 반영돼요.
- 첫 화면에서 받는 용량은 약 160KB(본문, CSS, JS)이고, 이미지는 그 장을 열 때만 받습니다. 예전 단일 파일(약 1.6MB) 대비 첫 로딩이 크게 가벼워졌어요.

## 출처와 참고

- 원 강의: Lydia Hallie, "Claude Code Deep Dive" (Frontend Masters, 2026.04.21) / [Master.dev 강좌](https://master.dev/courses/claude-code)
- 한국어 더빙판: [YouTube](https://youtu.be/f2hQD7dil2s) · 영어 원본 편집본: [Anthropic Engineer Reveals How to Build AI Agent Teams with Loops & Graphs](https://youtu.be/-hc8B8WA8MA) (영상 제목과 달리 실제 내용은 Claude Code 워크숍)
- 최신화 근거: [Claude Code 공식 문서](https://code.claude.com/docs) (Skills, Hooks, Subagents, Agent teams, Memory, Model config, Commands, Plugins, Permission modes), 공식 변경 기록
- 영상 캡처 이미지의 저작권은 원저작자에게 있으며, 이 강좌는 학습 목적의 요약 자료입니다.
- Claude Code는 거의 매주 업데이트되므로, 실제 사용 시 `/release-notes`와 공식 문서로 최신 내용을 확인하세요.
