# fo-mobile

Push의 모바일 앱이에요. iOS를 기준으로 만들고 Android도 같은 코드로 빌드해요. 번들 ID는 두 플랫폼 모두 `app.push.mobile`이고 URL 스킴은 `push`예요.

Push는 근거 수집부터 문서 작성, 지원, 면접, 오퍼까지 구직 과정을 한 작업공간에서 관리하는 서비스예요. fo-mobile은 그 서비스의 모바일 클라이언트로, 이동 중에 공고를 찾고 저장하고, Bot과 대화해 서류를 만들고, 지원 현황과 일정을 확인하려는 개인 구직자와 재직자를 위한 앱이에요. 화면은 한국어와 English를 지원하고 글꼴은 Noto Sans KR이에요.

탭은 홈·허브·소셜·Bot·마이 다섯 개이고 글자 없이 아이콘만 보여요. Bot 채팅과 Bot 프로필에서는 탭 바를 숨겨요.

## 화면

- 홈(`(tabs)/(home)`): 홈, 채용공고, 북마크, 내 활동, 섹션 전체, 공고 필터, 공고 상세, 지원, 연락처 확인, 통합 검색, 알림
- 허브(`(tabs)/(hub)`): 허브, 허브 필터, 프로필 상세, 제안
- 소셜(`(tabs)/(social)`): 소셜, 게시글 상세, 글쓰기
- Bot(`(tabs)/(bots)`): Bot 목록, 새 Bot, Bot 채팅, Bot 프로필, 회사 Bot, 실행 허용 범위, Bot 색, 예약한 일, 퀵스타트, 퀵스타트 전체, 선택 시트, 검토, 동의 시트, 자료 고르기, 자료함, 자료 상세, 링크 추가, 플랜, 계정, 계정 플랜, 사용량, 계정 프로필, 기억
- 마이(`(tabs)/(my)`): 마이, 서류 뷰어, Push 서류, Push 서류 편집, 이름 바꾸기, 프로필로 전환, Bot에 보내기, Bot에서 만들기, 오퍼, 보관한 오퍼, 오퍼 상세, 오퍼 메시지, 오퍼 답장, 팔로우, 내 글, 지원 상세, 캘린더, 일정 추가, 프로필 편집, 설정, 차단, 커리어 공개, 회사 인증, 약관, 설정 선택

## 기능

`src/features`의 모듈 16개예요. 화면은 `src/screens`에서 이 모듈의 훅·컴포넌트를 조립해요.

- `auth`: OAuth와 휴대폰 OTP 로그인, 세션 복원, 약관 동의, 로그아웃·계정 삭제
- `billing`: App Store·Play 구독(PRO·ULTRA)과 크레딧 충전, 구매 복구
- `bots`: Bot 목록·프로필, 회사 Bot, 색·허용 범위·예약 설정
- `chat`: Bot 채팅 SSE 스트림, 상태 줄·승인 카드·A2UI, 계정·플랜·사용량·기억 페이지
- `consent`: 참고 자료·마케팅 선택 동의 조회와 변경
- `home`: 홈 최신·마감·인기 섹션, 바로가기, 스냅샷 동기화
- `hub`: 프로필 탐색·필터, 팔로우, 500자 제안
- `jobs`: 공고 목록·필터·정렬, 공고 상세 WebView, 지원, 연락처 인증
- `materials`: 자료함(서류·북마크·링크), 링크 추가, Bot 전송
- `my`: 마이 프로필·서류·내 활동·설정, 프로필 편집
- `notifications`: APNs 등록, 알림함, 공지 배너, 알림 딥링크
- `search`: 공고·사람·게시글 통합 검색, 최근·인기 검색어
- `social`: 소셜 피드, 글쓰기(사진 4장), 댓글·좋아요·저장
- `sources`: 업로드한 이력서 파일 소스 조회
- `verification`: 재직·회사 인증 배지
- `web-detail`: fo-web 상세 WebView 예열·열기·뒤로 처리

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

```text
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
