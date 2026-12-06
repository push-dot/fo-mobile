# fo-mobile

Push의 모바일 앱이에요. iOS를 기준으로 만들고 Android도 같은 코드로 빌드해요. 번들 ID는 두 플랫폼 모두 `app.push.mobile`이고 URL 스킴은 `push`예요.

Push는 근거 수집부터 문서 작성, 지원, 면접, 오퍼까지 구직 과정을 한 작업공간에서 관리하는 서비스예요. fo-mobile은 그 서비스의 모바일 클라이언트로, 이동 중에 공고를 찾고 저장하고, Bot과 대화해 서류를 만들고, 지원 현황과 일정을 확인하려는 개인 구직자와 재직자를 위한 앱이에요. 화면은 한국어와 English를 지원하고 글꼴은 Noto Sans KR이에요.

탭은 홈·허브·소셜·Bot·마이 다섯 개이고 글자 없이 아이콘만 보여요. Bot 채팅과 Bot 프로필에서는 탭 바를 숨겨요.

## 주요 기능과 화면

- **홈·채용공고** — 새로 올라온 공고, 마감 임박 공고, 이번 주 많이 본 공고를 가로 섹션으로 보여 주고, 직군·기술 스택·경력·지역·고용형태 필터와 2열 무한 스크롤로 공고를 찾아요. 북마크, 통합 검색, 알림함이 홈 헤더에 있어요.
- **공고 상세·지원** — 공고 상세는 fo-web을 WebView로 열어 적합도와 요건을 보여 주고, 북마크·공유·Bot한테 보내기로 이어져요. 지원할 때는 서류 하나와 포트폴리오를 골라 제출하고, 기업이 연락할 휴대폰 번호와 이메일을 먼저 확인해요. 지원 단계는 마이 › 내 활동에서 추적해요.
- **허브** — 이름·직무·기술 검색과 재직 기간·커리어 상태 필터로 프로필을 찾고, 팔로우하거나 500자 제안을 보내요. 상대가 제안을 수락하면 1:1 메시지로 이어져요.
- **소셜** — 직장 생활·개발·일상·커리어 같은 카테고리 피드에서 글을 읽고, 사진을 최대 4장 붙여 글을 쓰고, 댓글과 답글을 남겨요. 마음에 드는 글은 저장해요.
- **Bot** — Push Bot과 회사마다 Bot 하나를 써요. 메시지는 SSE로 받고 연결이 끊겨도 이어 받아요. 상태 줄·할 일·diff·승인 카드로 작업 과정을 보여 주고, A2UI 카드, 퀵스타트, 실행 방식(항상 묻기·자동·바로 실행), 기억, 예약한 일, 자료함을 갖춰요.
- **마이** — 프로필·서류·내 활동 세 탭이에요. Push 서류는 모바일에서 섹션별로 고치고, 올린 PDF·DOCX는 미리보기·공유·Bot 전송·지원용 프로필 전환으로 이어져요. 캘린더와 Google Calendar 연동 상태, 플랜·사용량·크레딧 구매, 알림·공개 범위·언어·테마 설정도 여기 있어요.
- **알림과 접근성** — 마감 임박·제안·댓글·Bot 작업 완료·지원 상태 변경 알림을 APNs로 받고, 알림함과 딥링크로 해당 화면에 바로 가요. 다크 모드, Dynamic Type, 투명도·움직임 줄이기, 한국어·English를 지원해요.

## 요구 사항

- Node.js 22.13 이상과 pnpm 11.0.4
- Xcode와 iOS 17 이상 시뮬레이터 (Android는 Android Studio와 에뮬레이터)
- Expo/EAS 계정과 서명 권한 (클라우드 빌드·배포할 때)
- 이 폴더는 `push-fe` 모노레포의 `apps/fo-mobile` 서브모듈이라, 저장소만 따로 받아서는 설치되지 않아요

## 시작하기

`pnpm-lock.yaml`과 `expo-router` 패치는 `push-fe` 루트에 있어요. 서브모듈을 함께 받아 설치해요.

```sh
git clone --recurse-submodules https://github.com/push-dot/push-fe.git
cd push-fe
pnpm install
pnpm --filter @push/fo-mobile start        # Metro 개발 서버
pnpm --filter @push/fo-mobile ios          # iOS 시뮬레이터에 개발 빌드
pnpm --filter @push/fo-mobile start:test   # 스테이징 API로 실행
```

`ios`는 `expo run:ios`라서 처음 실행할 때 `ios/`를 생성하고 CocoaPods를 설치한 뒤 시뮬레이터를 띄워요. Expo 패키지를 더할 때는 `apps/fo-mobile`에서 `npx expo install <package>`로 버전을 맞추고, `push-fe` 루트에서 `pnpm install`한 뒤 잠금 파일을 함께 커밋해요.

클라우드 빌드는 `apps/fo-mobile`에서 실행해요.

```sh
pnpm eas:build --platform ios --profile preview
pnpm eas:build --platform ios --profile production
```

## 구조

```
src/app/          Expo Router 라우트. 로그인 전 화면과 로그인 뒤 (app)/(stack)
src/screens/      화면 컴포넌트. 플랫폼별 분리는 여기서
src/features/     auth, home, jobs, hub, social, bots, chat, materials, my, billing 등
src/shared/       디자인 시스템, 내비게이션, i18n, API·저장소 인프라
src/theme/        색·타이포·간격 토큰, Unistyles, 글꼴
modules/push-a2ui A2UI 카드 네이티브 뷰 (iOS Swift, Android Kotlin)
assets/           아이콘, 탭 이미지, Noto Sans KR
```

## 테스트와 CI

| 무엇 | 명령 |
| --- | --- |
| 단위 테스트와 화면·접근성 테스트 | `pnpm --filter @push/fo-mobile test` |
| 린트 | `pnpm --filter @push/fo-mobile lint` |
| 타입 검사 | `pnpm --filter @push/fo-mobile typecheck` |
| E2E (Maestro) | `maestro test .maestro/sign-in.yaml` |

`test`는 Vitest `unit`과 `screen` 프로젝트를 함께 돌려요. 화면 테스트는 `react-native-web`으로 jsdom에서 렌더링하고 axe-core로 버튼 이름·역할·라벨을 확인해요. `.github/workflows/ci.yml`은 PR과 `develop`·`main` push에서 push-fe를 받아 `pnpm install --frozen-lockfile` 후 turbo로 typecheck·lint·test를 실행해요.

## 관련 링크

- [제품 문서](https://github.com/push-dot/push-workspace/tree/main/docs) — PRD, 기능 명세, 기능 맵
- [push-fe](https://github.com/push-dot/push-fe) — 웹·모바일 모노레포
- [push-be](https://github.com/push-dot/push-be) — API
- [fo-web](https://github.com/push-dot/fo-web) — 웹 앱, 공고·프로필 상세 WebView
- [push-bot](https://github.com/push-dot/push-bot) — Bot 기능을 따로 떼어 낸 iOS 앱
