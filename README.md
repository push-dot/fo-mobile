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

## 화면

`src/app`의 라우트 75개가 화면 71개를 열어요. 경로는 `src/app` 기준이고 `(app)/(stack)` 그룹은 생략했어요. `postings/[id]`처럼 탭 스택에 함께 등록된 화면은 홈·허브·소셜·Bot·마이 어느 탭에서든 열려요.

**로그인 전**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 로그인 | `sign-in` | Google·Apple·GitHub 또는 휴대폰 번호로 시작해요 |
| 휴대폰 번호 | `phone` | 번호를 입력하고 인증번호를 요청해요 |
| 인증번호 | `verify-phone` | 6자리 OTP를 넣고 재전송 대기 시간을 지켜요 |
| 가입 약관 | `signup-terms` | 필수·선택 약관에 동의하고 가입을 끝내요 |
| 약관 재동의 | `reconsent-terms` | 약관이 바뀌면 다시 동의받아요 |
| 약관 본문 | `terms-view` | 서비스 약관·개인정보 처리방침을 읽고 동의해요 |

**하단 탭**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 홈 | `(tabs)/(home)` | 최신·마감 임박·인기 공고 섹션과 바로가기, 검색·알림 진입 |
| 허브 | `(tabs)/(hub)` | 사람 프로필 피드를 넘기고 팔로우·제안으로 이어져요 |
| 소셜 | `(tabs)/(social)` | 카테고리별 피드에서 글을 읽고 반응해요 |
| Bot | `(tabs)/(bots)` | 내 Bot과 회사 Bot을 모아 보여 주고 Bot 홈으로 들어가요 |
| 마이 | `(tabs)/(my)` | 프로필·서류·내 활동 세 탭을 오가요 |

**홈·공고**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 공고 목록 | `jobs` | 필터·정렬과 2열 무한 스크롤로 공고를 찾아요 |
| 북마크 | `bookmarks` | 저장한 공고를 모아 봐요 |
| 내 활동 | `my-activity` | 지원활동·캘린더·북마크·팔로우·게시글을 탭으로 봐요 |
| 섹션 전체 | `section/[kind]` | 홈의 최신·마감·인기 섹션을 전체 목록으로 열어요 |
| 공고 필터 | `job-filter` | 직군·기술·경력·지역·고용형태를 고르는 시트예요 |
| 공고 상세 | `postings/[id]` | fo-web을 WebView로 열어 적합도·요건을 보여 주고 북마크·공유·Bot 전송으로 이어져요 |
| 지원 | `apply` | 지원할 서류와 포트폴리오를 골라 제출해요 |
| 연락처 확인 | `contact` | 기업이 연락할 휴대폰·이메일을 인증해요 |

**허브**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 허브 필터 | `hub-filter` | 재직 기간·커리어 상태·탐색 범위를 고르는 시트예요 |
| 프로필 상세 | `profiles/[id]` | 프로필과 경력을 보고 팔로우·제안해요 |
| 제안 | `proposal` | 500자 제안을 써서 보내요 |

**소셜**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 게시글 상세 | `posts/[id]` | 글·댓글·답글을 읽고 좋아요·저장·댓글을 남겨요 |
| 글쓰기 | `compose` | 사진 4장까지 붙여 글을 써요 |

**Bot·채팅**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| Bot 채팅 | `bots/[botId]` | SSE로 메시지를 주고받고 상태 줄·승인 카드·A2UI 카드를 봐요 |
| Bot 프로필 | `bots/[botId]/profile` | Bot 소개와 설정으로 들어가요 |
| 회사 Bot | `bots/[botId]/companies` | 함께 쓰는 회사 Bot 이름을 모아 봐요 |
| Bot 만들기 | `bots/new` | 회사 Bot을 새로 만들어요 |
| 실행 허용 범위 | `bots/[botId]/allowed` | Bot이 어떤 명령을 실행할 수 있는지 정해요 |
| Bot 색 | `bots/[botId]/color` | Bot 색을 고르는 시트예요 |
| 예약한 일 | `bots/[botId]/schedules` | Bot이 예약해 둔 작업을 봐요 |
| 퀵스타트 | `quick-start/[key]` | 자주 쓰는 요청을 골라 대화를 시작해요 |
| 퀵스타트 전체 | `quick-start/[key]/all` | 퀵스타트 항목을 전체 목록으로 열어요 |
| 선택 시트 | `choice` | Bot이 물어본 선택지·폼·입력을 받는 공용 시트예요 |
| 검토 | `review` | Bot이 고친 문서의 변경점을 확인하고 승인해요 |
| 동의 시트 | `consent` | 참고 자료·마케팅 동의를 요청해요 |
| 자료 고르기 | `material-picker` | 대화에 보낼 자료를 골라요 |
| 플랜 | `plan` | PRO·ULTRA 플랜과 크레딧을 사요 |
| 계정 | `account` | 플랜·사용량·기억으로 가는 Bot 계정 메뉴예요 |
| 계정 플랜 | `account/plan` | Bot 계정에서 플랜을 바꿔요 |
| 사용량 | `account/usage` | 크레딧 사용량을 봐요 |
| 계정 프로필 | `account/profile` | 내 프로필을 Bot 계정에서 봐요 |
| 기억 | `account/memories` | Bot이 기억한 내용을 보고 지워요 |

**자료·서류**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 자료 | `materials` | 서류·북마크·링크를 탭과 검색으로 찾아요 |
| 자료 상세 | `materials/[kind]/[id]` | 자료 내용을 보고 Bot에 보내거나 지원에 써요 |
| 링크 추가 | `materials/link-add` | URL을 자료로 저장해요 |
| Bot에 보내기 | `materials/pick` | 자료를 보낼 Bot을 골라요 |
| Bot에서 만들기 | `materials/create-pick` | 자료를 만들 Bot을 골라요 |
| 서류 뷰어 | `docs/[id]` | 올린 PDF·DOCX를 미리 보고 공유해요 |
| Push 서류 | `docs/push` | Push가 만든 서류 목록을 봐요 |
| Push 서류 편집 | `docs/push/[id]` | 섹션별로 서류를 고쳐요 |
| 이름 바꾸기 | `docs/[id]/rename`, `docs/push/[id]/rename` | 서류 이름을 바꿔요 |
| 프로필로 전환 | `docs/[id]/to-profile` | 서류를 지원용 프로필로 바꿔요 |

**지원·오퍼·활동**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 오퍼 | `offers` | 받은·보낸 오퍼를 모아 봐요 |
| 보관한 오퍼 | `offers/archived` | 보관한 오퍼를 봐요 |
| 오퍼 상세 | `offers/[id]` | 오퍼 조건과 상태를 봐요 |
| 오퍼 메시지 | `offers/[id]/messages` | 회사와 1:1로 메시지를 주고받아요 |
| 오퍼 답장 | `offers/[id]/reply` | 오퍼에 수락·거절로 답해요 |
| 팔로우 | `activity/follows` | 팔로잉·팔로워 목록을 봐요 |
| 내 글 | `activity/posts` | 내가 쓴 글을 모아 봐요 |
| 지원 상세 | `activity/applications/[id]` | 지원 단계와 이력을 봐요 |
| 캘린더 | `activity/calendar` | 달력에서 날짜를 골라요 |
| 일정 추가 | `activity/add-event` | 면접·마감 일정을 넣어요 |
| 프로필 편집 | `edit-profile/[section]`, `account/edit-profile/[section]` | 이름·경력·기술 같은 섹션을 고쳐요 |

**검색·알림**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 통합 검색 | `search` | 공고·사람·게시글을 한 번에 찾아요 |
| 알림 | `notifications` | 알림을 모아 보고 모두 읽음으로 바꿔요 |

**설정**

| 화면 | 라우트 | 설명 |
| --- | --- | --- |
| 설정 | `settings` | 알림·공개 범위·언어·테마·계정을 바꿔요 |
| 차단 | `settings/blocked` | 차단한 사용자를 관리해요 |
| 커리어 공개 | `settings/career` | 커리어 상태를 누구에게 보여 줄지 정해요 |
| 회사 인증 | `settings/company` | 재직 중인 회사를 인증해요 |
| 약관 | `settings/legal` | 약관·개인정보 문서 목록을 봐요 |
| 설정 선택 | `settings/pick` | 언어·테마 같은 값을 고르는 시트예요 |

## 기능

`src/features`의 모듈 16개예요. 화면은 `src/screens`에서 이 모듈의 훅·컴포넌트를 조립해요.

| 모듈 | 하는 일 |
| --- | --- |
| `auth` | OAuth와 휴대폰 OTP 로그인, 세션 복원, 약관 동의, 로그아웃·계정 삭제 |
| `billing` | App Store·Play 구독(PRO·ULTRA)과 크레딧 충전, 구매 복구 |
| `bots` | Bot 목록·프로필, 회사 Bot, 색·허용 범위·예약 설정 |
| `chat` | Bot 채팅 SSE 스트림, 상태 줄·승인 카드·A2UI, 계정·플랜·사용량·기억 페이지 |
| `consent` | 참고 자료·마케팅 선택 동의 조회와 변경 |
| `home` | 홈 최신·마감·인기 섹션, 바로가기, 스냅샷 동기화 |
| `hub` | 프로필 탐색·필터, 팔로우, 500자 제안 |
| `jobs` | 공고 목록·필터·정렬, 공고 상세 WebView, 지원, 연락처 인증 |
| `materials` | 자료함(서류·북마크·링크), 링크 추가, Bot 전송 |
| `my` | 마이 프로필·서류·내 활동·설정, 프로필 편집 |
| `notifications` | APNs 등록, 알림함, 공지 배너, 알림 딥링크 |
| `search` | 공고·사람·게시글 통합 검색, 최근·인기 검색어 |
| `social` | 소셜 피드, 글쓰기(사진 4장), 댓글·좋아요·저장 |
| `sources` | 업로드한 이력서 파일 소스 조회 |
| `verification` | 재직·회사 인증 배지 |
| `web-detail` | fo-web 상세 WebView 예열·열기·뒤로 처리 |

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
src/app/          Expo Router 라우트 75개. 로그인 전 5개, 탭 아래 32개, 시트·상세 스택 38개
src/screens/      화면 컴포넌트 71개. auth, home, hub, jobs, social, bots, chat, materials, my, notifications, search, choice, consent, tabs
src/features/     auth, billing, bots, chat, consent, home, hub, jobs, materials, my, notifications, search, social, sources, verification, web-detail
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
