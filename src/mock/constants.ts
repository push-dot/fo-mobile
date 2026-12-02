import type { Posting, PostingDetail } from '@push/api-client'
import type { QsData } from '@/features/chat'
import type { MockCard, MockDiffLine, MockHubProfileRow, MockLinkRow, MockPostingRow } from './types'

export const MOCK_ME_NAME = '김서준'

export const MOCK_MOAPAY = '모아페이'

export const MOCK_TIMING = {
  responseMs: 250,
  hangMs: 10 * 60_000,
  uploadMs: 1800,
  acceptOfferMs: 3000,
  codeCooldownSeconds: 60,
  codeExpiresMs: 600_000,
  phoneCooldownSeconds: 170,
  phoneExpiresMs: 180_000,
  tokenExpiresSeconds: 3600,
} as const

export const ME_BASE_COPY = {
  offerNotFound: '제안을 찾지 못했어요',
} as const

export const ME_CONTACT_COPY = {
  companies: { 'moapay.co.kr': MOCK_MOAPAY } as Record<string, string>,
} as const

export const ME_PROFILE_COPY = {
  headline: '결제 시스템을 만드는 백엔드 개발자',
  intro: '4년 동안 결제·정산 시스템을 설계하고 운영했어요. 트래픽이 몰리는 기간에도 장애 없는 결제를 만드는 데 집중해 왔어요.',
  moaRole: '백엔드 엔지니어',
  moaDescription: '결제 승인 API와 정산 배치를 맡고 있어요.',
  haru: '하루랩스',
  haruRole: '서버 개발자',
  introMore: '요즘은 Kafka 기반 이벤트 처리와 부하 테스트에 관심이 많아요.',
} as const

export const ME_SETTINGS_COPY = {
  memories: {
    'mem-remote': '주 2일 이상 재택근무를 원해요.',
    'mem-stack': 'TypeScript와 React Native를 주로 써요.',
    'mem-size': '50명 이하 스타트업을 선호해요.',
  },
} as const

export const ME_DOCUMENTS_COPY = {
  titles: {
    d1: '서버 개발자 이력서',
    d2: '경력기술서',
    d3: '백엔드 엔지니어 이력서',
    d4: '플랫폼 백엔드 이력서',
    d5: '서버 엔지니어 이력서',
    agent: '김서준_모아페이_백엔드',
    draft: '모아페이 맞춤 이력서',
    chatAi: '모아페이_맞춤_이력서_v2',
    applied: '김서준_백엔드_이력서_2026',
    fallback: '지원용 프로필',
  },
  notFound: '서류를 찾지 못했어요',
  heading: { headline: '헤드라인', intro: '소개', careers: '경력', skills: '기술 스택' },
  hub: {
    headline: '대규모 결제 트래픽을 견디는 서버를 만들어요',
    intro: '결제 승인과 정산 서버를 4년째 만들고 있어요. 트래픽이 몰려도 멈추지 않는 서버, 장애가 나도 돈이 새지 않는 구조를 설계하는 일을 잘해요.',
    moa: '모아페이 | 백엔드 엔지니어 | 2022-03-01 |  | 결제 승인 API를 다시 설계해 p95 응답 시간을 320ms에서 140ms로 줄이고, Kafka로 하루 280만 건을 처리했어요.',
    haru: '하루랩스 | 서버 개발자 | 2021-01-01 | 2022-02-28',
  },
  profile: {
    moa: '모아페이 | 백엔드 엔지니어 | 2022-03-01 |  | 결제 승인 API와 정산 배치를 맡고 있어요.',
  },
  block: '결제 승인 API를 설계해 p95 응답 시간을 줄였어요.',
} as const

export const ME_SOURCES_COPY = {
  files: {
    s1: '김서준_백엔드_이력서_2026.pdf',
    s2: '경력기술서_모아페이.docx',
    s3: '포트폴리오_결제시스템.pdf',
    ai: '모아페이_백엔드_이력서_v2.pdf',
    upload: '새 서류.pdf',
  },
  jobNotFound: '작업을 찾지 못했어요',
  badName: '이름을 확인해 주세요',
  draftIntro: '결제 시스템을 만드는 4년차 백엔드 개발자예요. 트래픽이 몰리는 기간에도 멈추지 않는 결제를 만드는 데 집중해 왔어요.',
  draftMoa: '결제 승인 API를 다시 설계해 p95 응답 시간을 320ms에서 140ms로 줄였어요\nKafka로 승인 이벤트를 분리해 하루 280만 건을 처리했어요',
} as const

export const ME_OFFERS_COPY = {
  postingTitle: '결제 플랫폼 시니어 엔지니어',
  people: {
    jihyun: ['오지현', MOCK_MOAPAY, '결제 플랫폼팀 채용 담당'],
    doyun: ['박도윤', '하루랩스', 'iOS 개발자'],
    jiwoo: ['최지우', '파도AI', '데이터 엔지니어'],
    greenticket: ['그린티켓 채용팀', '그린티켓', '서버 개발자 포지션'],
    nuri: ['누리클라우드 채용팀', '누리클라우드', '프론트엔드 포지션'],
    haeun: ['이하은', '누리클라우드', '프론트엔드 개발자'],
    minjae: ['정민재', '별빛게임즈', 'DevOps'],
  },
  messages: {
    o1: '서준 님, 안녕하세요! 허브에서 프로필 보고 연락드려요.\n\n결제 승인 API를 다시 설계하신 경험이 지금 저희 결제 플랫폼팀의 고민과 딱 맞아서요. 시니어 포지션으로 30분 정도 가볍게 커피챗 어떠세요?',
    o2: '주말 사이드 프로젝트를 같이 하실 백엔드 개발자를 찾고 있어요. 정산 쪽 경험이 있으시면 큰 도움이 될 것 같아요.',
    o3: '정산 데이터 파이프라인 경험을 듣고 싶어요. 30분 정도 이야기 나눌 수 있을까요?',
    o4: '서버 개발자 포지션에 관심 있으시면 이야기 나눠 보고 싶어요.',
    o8: '프론트엔드 포지션도 열려 있어요. 백엔드와 같이 보실 생각 있으시면 이야기 나눠요.',
    o5: '디자인 시스템 경험이 인상 깊어서 커피챗 제안드려요.',
    o6: '정산 데이터 파이프라인 이야기를 나눠 보고 싶어요.',
    o7: '쿠버네티스 운영 노하우가 궁금해요. 30분 괜찮으실까요?',
    o1Row: '결제 플랫폼팀 시니어 포지션으로 가볍게 커피챗 어떠세요? 승인 API 개선하신 경험이 딱 저희 팀 고민이에요.',
    o1Opening: '서준 님, 안녕하세요! 허브에서 프로필 보고 연락드려요. 결제 승인 API를 다시 설계하신 경험이 저희 팀 고민과 딱 맞아서요. 30분 정도 커피챗 어떠세요?',
  },
  thread: {
    m1: '좋아요! 다음 주 화요일 점심 어떠세요?',
    m2: '좋아요. 강남역 근처에서 12시 반에 봬요.',
    m3: '제안 고마워요. 이번 주 금요일 저녁 괜찮으세요?',
    o1Reply: '목요일 저녁 7시, 강남역 근처 어떠세요?',
  },
  blocked: { jihyun: '오지현', minjae: '한민재' },
  replyAlias: { 'thank you': '제안 감사해요, 지현 님! 다음 주 화요일이나 목요일 저녁이면 좋아요.' } as Record<string, string>,
  failingBodies: ['좋아요. 그때 뵐게요!', 'fail'],
  sendFailed: '메시지를 보내지 못했어요',
} as const

export const ME_APPLICATIONS_COPY = {
  rows: {
    a1: ['모아페이', '백엔드 엔지니어 (Kotlin·Spring)'],
    a2: ['도토리증권', '서버 개발자 (Go)'],
    a3: ['별빛게임즈', 'DevOps 엔지니어'],
    a4: ['라온헬스', '백엔드 개발자 (Java)'],
    a5: ['새벽마켓', '결제 플랫폼 엔지니어'],
  },
  ready: [
    ['a6', '다온뱅크', '서버 개발자', 76],
    ['a7', '해솔페이', '결제 플랫폼 개발', 69],
    ['a8', MOCK_MOAPAY, '백엔드 엔지니어', 81],
    ['a9', '온다컴퍼니', '플랫폼 백엔드', 81],
    ['a10', '리프페이', '서버 엔지니어', 72],
  ],
  topGap: 'Kafka 운영 경험과 부하 테스트 근거가 부족해요',
  documentTitle: '김서준_백엔드_이력서_2026',
  notFound: '지원 내역을 찾지 못했어요',
} as const

export const ME_CALENDAR_COPY = {
  titles: {
    e1: '라온헬스 후속 연락',
    e2: '도토리증권 기술 면접',
    e3: '도토리증권 서버 개발자',
    e4: '포트폴리오 정리',
    e5: '모아페이 결제 플랫폼팀 1차 면접',
    e6: '파도AI 데이터 분석가',
    e8: '그린티켓 그로스 마케터',
    e9: '도토리증권 결과 확인',
    e10: '별빛게임즈 1차 면접',
    e11: '부하 테스트 스터디',
    e12: '모아페이 면접 후기 보내기',
    e13: '결제 플랫폼팀 1차 면접',
    e14: '모아페이 면접 감사 메일 보내기',
    e15: '오지현 님과 커피챗',
    e16: '파도AI 데이터 분석가',
  },
  notes: {
    confirmDocs: '서류 확정이 필요해요',
    pangyo: '판교 오피스',
    fromOffer: '받은 제안을 수락해서 잡힌 일정이에요',
  },
} as const

export const ME_FOLLOWS_COPY = {
  follows: [
    ['u2', '이하은', 'React로 사용자 경험을 다듬어요'],
    ['u-taeyoon', '김태윤', '결제 시스템을 만드는 백엔드 개발자'],
    ['u4', '최지우', '데이터 파이프라인 · Spark · Airflow'],
    ['u3', '박도윤', 'SwiftUI로 앱을 만드는 iOS 개발자'],
    ['u5', '정민재', '쿠버네티스 운영이 즐거운 DevOps'],
    ['u-seoyun', '한서윤', '디자인 시스템을 만드는 프론트엔드'],
    ['u-jiho', '오지호', '추천 시스템 · ML 엔지니어'],
    ['u-sua', '윤수아', 'QA 자동화에 진심인 엔지니어'],
    ['u-geonwoo', '임건우', '결제 보안 · 인증 서버'],
  ],
  follower: ['u-jihyun', '오지현', '모아페이 결제 플랫폼팀 채용 담당'],
  myPosts: {
    mp1: '연봉 협상 전에 정리하면 좋은 것들',
    mp2: '결제 승인 API p95를 절반 아래로 줄인 이야기',
    mp3: '4년차 백엔드, 사이드 프로젝트 어떻게 하세요?',
    mp4: 'Kafka 컨슈머 랙, 이렇게 잡았어요',
    mp5: '이직 준비하면서 바꾼 이력서 3가지',
    mp6: 'Redis 분산 락, 생각보다 까다로웠던 점',
    mp7: '팀 옮기고 첫 한 달 동안 한 일',
    mp8: '정산 배치를 Spring Batch로 옮긴 후기',
  },
  commented: {
    cp1: ['Kafka 컨슈머 랙, 다들 어떻게 모니터링하세요?', '정민재'],
    cp2: ['판교 근처 백엔드 커피챗 하실 분', '김태윤'],
  },
  body: '이직하면서 연봉 협상을 세 번 해 봤는데, 매번 준비한 만큼 결과가 달랐어요. 지금 연봉과 성과 숫자, 원하는 범위와 그 근거, 연봉 말고 협상할 수 있는 것들까지 미리 적어 두면 훨씬 덜 흔들려요.\n\n특히 "지금 얼마 받으세요?"라는 질문에 바로 숫자로 답하지 않는 연습이 제일 도움이 됐어요.',
  postNotFound: '게시물을 찾을 수 없어요',
  comments: [
    ['mc-1', 'u-haeun', '이하은', '숫자로 바로 답하지 않기, 다음 협상 때 꼭 써 볼게요.', 20],
    ['mc-2', 'u3', '박도윤', '연봉 말고 협상할 수 있는 것들 예시도 더 궁금해요!', 18],
  ],
} as const

export const POSTING_ROWS: readonly MockPostingRow[] = [
  { id: 'p1', company: '모아페이', title: '백엔드 엔지니어 (Kotlin·Spring)', location: '서울 강남구', careerMin: 4, careerMax: 6, skills: ['Kotlin', 'Spring Boot', 'JPA', 'Kafka'], deadlineIn: 13, bookmarked: true, sourceUrl: 'https://careers.moapay.kr/jobs/1182' },
  { id: 'p2', company: '파도AI', title: '데이터 분석가', jobCategory: 'data', location: '서울 서초구', careerMin: 0, skills: ['SQL', 'Python'], deadlineIn: 2 },
  { id: 'p3', company: '도토리증권', title: '서버 개발자 (Go)', location: '서울 영등포구', careerMin: 4, careerMax: 6, skills: ['Go', 'gRPC'], deadlineIn: 3 },
  { id: 'p4', company: '누리클라우드', title: '프론트엔드 개발자 (React)', location: '서울 마포구', careerMin: 1, careerMax: 3, skills: ['React', 'TypeScript'], deadlineIn: 21 },
  { id: 'p5', company: '그린티켓', title: '그로스 마케터', jobCategory: 'marketing', location: '서울 중구', careerMin: 1, careerMax: 3, deadlineIn: 4, createdAt: '2026-10-18T09:00:00Z' },
  { id: 'p6', company: '새벽마켓', title: 'ML 엔지니어', location: '서울 송파구', careerMin: 7, skills: ['PyTorch', 'Python'], deadlineIn: 5 },
  { id: 'p7', company: '라온헬스', title: '안드로이드 개발자', location: '서울 강남구', careerMin: 1, careerMax: 3, skills: ['Kotlin', 'Android'], deadlineIn: 6, bookmarked: true },
  { id: 'p8', company: '별빛게임즈', title: 'DevOps 엔지니어', location: '경기 성남시', careerMin: 4, careerMax: 6, skills: ['Kubernetes', 'AWS'], deadlineIn: 16, bookmarked: true },
  { id: 'p9', company: '누리클라우드', title: '백엔드 개발자', location: '서울 마포구', careerMin: 3, careerMax: 5, skills: ['Java', 'Spring Boot', 'MySQL'], deadlineIn: 24, createdAt: '2026-10-18T09:00:00Z' },
  { id: 'p10', company: '라온헬스', title: '백엔드 개발자 (Java)', location: '서울 강남구', careerMin: 1, careerMax: 3, skills: ['Java', 'JPA', 'AWS'], deadlineIn: 32, createdAt: '2026-10-17T09:00:00Z' },
  { id: 'p11', company: '그린티켓', title: '백엔드 엔지니어 (Node.js)', location: '서울 중구', careerMin: 2, careerMax: 4, skills: ['Node.js', 'TypeScript'], deadlineIn: 27, createdAt: '2026-10-16T09:00:00Z' },
  { id: 'p12', company: '별빛게임즈', title: '게임 서버 백엔드', location: '성남 판교', careerMin: 3, skills: ['C++', 'Go'], deadlineIn: 42, createdAt: '2026-10-15T09:00:00Z' },
  { id: 'p13', company: '모아페이', title: '프로덕트 디자이너', jobCategory: 'design', location: '서울 강남구', careerMin: 3, careerMax: 5, skills: ['Figma'], deadlineIn: null, createdAt: '2026-10-14T09:00:00Z' },
  { id: 'p14', company: '파도AI', title: 'AI 엔지니어 (LLM)', location: '원격', careerMin: 4, careerMax: 6, skills: ['Python', 'PyTorch'], employmentType: 'contract', deadlineIn: 20, createdAt: '2026-10-13T09:00:00Z' },
  { id: 'p15', company: '바다물류', title: '데이터 엔지니어', jobCategory: 'data', location: '부산 해운대구', careerMin: 1, careerMax: 3, skills: ['Kafka', 'Python', 'AWS'], deadlineIn: 30, createdAt: '2026-10-12T09:00:00Z' },
  { id: 'p16', company: '하늘항공', title: '서비스 기획자', jobCategory: 'plan', location: '인천 중구', careerMin: 0, deadlineIn: 9, createdAt: '2026-10-11T09:00:00Z' },
  { id: 'p17', company: '한빛연구소', title: '연구 데이터 분석 인턴', jobCategory: 'data', location: '대전 유성구', careerMin: 0, skills: ['Python', 'SQL'], employmentType: 'intern', deadlineIn: 13, createdAt: '2026-10-10T09:00:00Z' },
  { id: 'p18', company: '새벽마켓', title: 'B2B 영업 매니저', jobCategory: 'sales', location: '서울 송파구', careerMin: 4, careerMax: 6, deadlineIn: 34, createdAt: '2026-10-09T09:00:00Z' },
  { id: 'p19', company: '도토리증권', title: 'HR 비즈니스 파트너', jobCategory: 'hr', location: '서울 영등포구', careerMin: 7, careerMax: 9, deadlineIn: null, createdAt: '2026-10-08T09:00:00Z' },
  { id: 'p20', company: '그린티켓', title: '재무회계 담당자', jobCategory: 'ops', location: '서울 중구', careerMin: 1, careerMax: 3, deadlineIn: 37, createdAt: '2026-10-07T09:00:00Z' },
  { id: 'p21', company: '누리클라우드', title: '프론트엔드 개발자 (Vue)', location: '원격', careerMin: 1, careerMax: 3, skills: ['Vue', 'TypeScript'], employmentType: 'freelance', deadlineIn: 22, createdAt: '2026-10-06T09:00:00Z' },
  { id: 'p22', company: '라온헬스', title: 'iOS 개발자', location: '서울 서초구', careerMin: 10, skills: ['Swift', 'SwiftUI'], deadlineIn: 43, createdAt: '2026-10-05T09:00:00Z' },
  { id: 'p23', company: '바다물류', title: '물류 시스템 개발자', location: '경기 수원시', careerMin: 4, careerMax: 6, skills: ['Java', 'Spring Boot'], employmentType: 'dispatch', deadlineIn: 40, createdAt: '2026-10-04T09:00:00Z' },
  { id: 'p24', company: '모아페이', title: '퍼포먼스 마케터', jobCategory: 'marketing', location: '서울 강남구', careerMin: 1, careerMax: 3, deadlineIn: 18, createdAt: '2026-10-03T09:00:00Z' },
  { id: 'p25', company: '모아페이', title: '결제 플랫폼 시니어 엔지니어', location: '서울 강남구', careerMin: 5, deadlineIn: 21, createdAt: '2026-10-02T09:00:00Z' },
  { id: 'p-nuri-long', company: '누리클라우드 플랫폼엔지니어링코리아 판교캠퍼스 유한회사', title: '플랫폼 엔지니어', location: '경기 성남시', careerMin: 3, deadlineIn: -1, createdAt: '2026-09-01T09:00:00Z' },
  { id: 'p-moa-short', company: '모아페이', title: '백엔드 엔지니어', location: '서울 강남구', careerMin: 4, careerMax: 6, deadlineIn: -1, createdAt: '2026-09-01T09:00:00Z' },
]

export const POSTING_HOME_LATEST_TITLES: Record<string, string> = {
  p1: '백엔드 엔지니어 (Kotlin·Spring) · 결제 플랫폼팀',
  p2: '데이터 분석가 (추천·검색 랭킹 실험 설계)',
}

export const POSTING_DETAILS: Record<string, Partial<Omit<PostingDetail, keyof Posting>>> = {
  p1: {
    requirements: ['Kotlin 또는 Java로 4년 이상 서버 개발', 'Spring Boot, JPA 실무 경험'],
    preferred: ['결제·금융 도메인 경험', 'Kafka 등 메시징 시스템 운영 경험'],
    workConditions: { 근무: '주 5일, 유연 출퇴근 (코어 11–16시)', 보상: '연봉 협의 · 스톡옵션' },
  },
}

export const POSTING_SHOWN_TOTALS: Record<string, number> = {
  '': 1284,
  'careerYears=4-6': 386,
  'category=dev,data': 512,
  'skills=Kotlin,Spring Boot,Kafka': 214,
  'location=서울 강남구,서울 서초구,서울 마포구': 398,
  'employmentType=full_time': 1021,
}

export const POSTING_LOCATION_COUNTS: [string, number][] = [
  ['서울 강남구', 214], ['서울 서초구', 96], ['서울 마포구', 88], ['서울 영등포구', 71], ['서울 송파구', 64], ['서울 성동구', 58],
  ['서울 용산구', 41], ['서울 중구', 39], ['서울 종로구', 33], ['서울 강서구', 30], ['서울 구로구', 27], ['서울', 81],
  ['경기 성남시', 132], ['경기 수원시', 58], ['인천 중구', 47], ['부산 해운대구', 39], ['대전 유성구', 28], ['원격', 63],
  ['대구 수성구', 31], ['광주 북구', 22], ['울산 남구', 19], ['세종 세종시', 14], ['강원 춘천시', 17], ['제주 제주시', 24],
]

export const POSTING_SHEET_TITLES: Record<string, string> = { p1: '백엔드 엔지니어' }

export const POSTING_OWN_COMPANY = MOCK_MOAPAY

export const POSTING_COPY = {
  notFound: '공고를 찾지 못했어요.',
  description: '결제 승인·취소 API를 설계하고 개발해요\n정산 배치의 성능과 정확도를 높여요',
  pangyo: '성남 판교',
} as const

export const HOME_PEOPLE = [
  { userId: 'u-taeyoon', displayName: '김태윤', headline: '결제 시스템을 만드는 백엔드 개발자', tenureYears: 5, skills: ['Kotlin'] },
  { userId: 'u-subin', displayName: '이수빈', headline: '3년차 백엔드 · Node.js', tenureYears: 3, skills: ['Node.js'] },
  { userId: 'u-hyunwoo', displayName: '윤현우', headline: '백엔드 · 대용량 트래픽 경험', tenureYears: 7 },
  { userId: 'u4', displayName: '최지우', headline: '데이터 파이프라인 · 백엔드 협업', tenureYears: 5, skills: ['Spark'] },
  { userId: 'u-jihyun', displayName: '오지현', headline: '모아페이 결제 플랫폼팀 백엔드 리드', tenureYears: 9, skills: ['Kotlin', 'Spring Boot'] },
  { userId: 'u-doyun', displayName: '박도윤', headline: '백엔드 개발자 · Go, gRPC', tenureYears: 5, skills: ['Go'] },
  { userId: 'u-seoyeon', displayName: '이서연', headline: '데이터 엔지니어 · 추천 시스템', jobCategory: 'data', tenureYears: 4 },
] as const

export const HOME_POSTS = {
  'post-1': ['이수빈', '3년차 백엔드, 이직 타이밍 고민돼요', '지금 회사에서 배울 건 다 배운 느낌인데, 연봉 협상 시즌까지 기다리는 게 나을까요?'],
  s2: ['김서준', '결제 승인 API p95를 절반 아래로 줄인 이야기', '백엔드 팀에서 승인 API의 병목을 찾아 p95를 절반 아래로 줄인 과정을 정리했어요.'],
  s3: ['윤현우', '백엔드 면접에서 자주 받은 질문 정리', '트랜잭션과 인덱스 질문이 가장 많았어요.'],
  s4: ['강민호', '프론트에서 백엔드로 옮긴 1년 회고', '직무를 옮기며 배운 것들을 적어 봤어요.'],
  s5: ['박도윤', '백엔드 3년차, 이직 준비 어떻게 하세요?', '포트폴리오에 어떤 프로젝트를 넣을지 고민이에요.'],
  s6: ['오지현', '결제 시스템 백엔드 면접 후기', '정산 배치와 멱등성 질문이 많았어요.'],
  s7: ['이서연', '데이터 엔지니어 커피챗 하실 분', '판교 근처에서 편하게 이야기해요.'],
} as const

export const HOME_SEARCH = {
  boardQuery: '백엔드',
  boardTitles: { p3: '서버·백엔드 개발자 (Go)' } as Record<string, string>,
  trendingTerms: ['프론트엔드', 'React', '신입 개발자', 'AI 엔지니어', 'PM', '재택 근무', 'Go', '데이터 분석'],
} as const

export const HOME_NOTIFICATIONS = {
  stage: '지원 상태가 바뀌었어요',
  botDone: 'Bot 작업 완료',
  offer: '제안 받음',
  deadline: '마감 임박 공고',
  comment: '댓글과 답글',
  bodies: {
    n1: '모아페이 백엔드 엔지니어 · 면접 진행 중',
    n2: '모아페이 맞춤 이력서를 다 만들었어요. 적합도 6.9 → 8.1',
    n3: '오지현 님이 결제 플랫폼팀 커피챗을 제안했어요.',
    n4: '북마크한 파도AI 데이터 분석가 공고가 2일 남았어요.',
    n5: '박도윤 님이 내 글에 답글을 남겼어요. “저도 같은 고민이었어요!”',
    n6: '도토리증권 서버 개발자 (Go) 공고가 3일 남았어요.',
    n7: '도토리증권 공고 갭 분석을 마쳤어요. 적합도 7.8',
    n8: '한지민 님이 정산팀 채용 제안을 보냈어요.',
  },
} as const

export const HUB_PROFILES: readonly MockHubProfileRow[] = [
  { userId: 'u-taeyoon', displayName: '김태윤', headline: '결제 시스템을 만드는 백엔드 개발자', tenureYears: 5, careerStatus: 'seeking', skills: ['Kotlin', 'Spring Boot', 'Kafka'], followerCount: 128 },
  {
    userId: 'u2',
    displayName: '이하은',
    headline: 'React로 사용자 경험을 다듬어요',
    tenureYears: 4,
    careerStatus: 'seeking',
    verifiedCompany: { name: '누리클라우드' },
    intro: '커머스와 SaaS 제품에서 프론트엔드를 맡아 왔어요. 디자인 시스템을 만들고, 느린 화면을 빠르게 바꾸는 일을 좋아해요.',
    careers: [
      { company: '누리클라우드', role: '프론트엔드 개발자', startedOn: '2023-03-01', endedOn: null, description: '관리자 콘솔을 Next.js로 옮기고 디자인 시스템을 만들었어요.' },
      { company: '하루랩스', role: '웹 개발자', startedOn: '2021-07-01', endedOn: '2023-02-28', description: '' },
    ],
    skills: ['React', 'TypeScript', 'Next.js', 'Zustand', 'Storybook'],
    followerCount: 128,
    followingCount: 42,
    postCount: 15,
  },
  { userId: 'u3', displayName: '박도윤', headline: 'SwiftUI로 앱을 만드는 iOS 개발자', tenureYears: 3, careerStatus: 'feedback', skills: ['Swift', 'SwiftUI'] },
  { userId: 'u4', displayName: '최지우', headline: '데이터 파이프라인 · Spark · Airflow', tenureYears: 5, careerStatus: 'seeking', skills: ['Spark', 'Airflow', 'Python'] },
  { userId: 'u5', displayName: '정민재', headline: '쿠버네티스 운영이 즐거운 DevOps', tenureYears: 4, careerStatus: 'satisfied', skills: ['Kubernetes', 'AWS'] },
  { userId: 'u6', displayName: '한서연', headline: '실험으로 증명하는 프로덕트 디자이너', jobCategory: 'design', tenureYears: 6, careerStatus: 'seeking', skills: ['Figma'] },
  { userId: 'u7', displayName: '오지훈', headline: '추천 랭킹을 고민하는 데이터 분석가', jobCategory: 'data', tenureYears: 2, careerStatus: 'feedback', skills: ['SQL', 'Python'] },
  { userId: 'u8', displayName: '윤채원', headline: '0→1 서비스를 기획하는 PM', jobCategory: 'plan', tenureYears: 8, careerStatus: 'satisfied' },
  { userId: 'u9', displayName: '강현우', headline: '퍼포먼스 마케팅과 그로스 실험', jobCategory: 'marketing', tenureYears: 3, careerStatus: 'seeking' },
  { userId: 'u10', displayName: '서지민', headline: 'B2B SaaS 세일즈를 이끌어요', jobCategory: 'sales', tenureYears: 11, careerStatus: 'satisfied' },
  { userId: 'u11', displayName: '임도현', headline: 'Go로 트래픽을 견디는 서버를 만들어요', tenureYears: 7, careerStatus: 'seeking', skills: ['Go', 'gRPC'] },
  { userId: 'u12', displayName: '문예린', headline: 'ML 모델을 서비스로 옮기는 엔지니어', jobCategory: 'data', tenureYears: 1, careerStatus: 'seeking', skills: ['PyTorch'] },
]

export const HUB_COPY = {
  offerMessage: '가볍게 커피챗 나눠 보고 싶어요.',
  notFound: '프로필을 찾지 못했어요.',
  messageLength: '메시지는 1–500자로 써 주세요.',
  alreadySent: '이미 제안을 보냈어요.',
  me: '나',
} as const

export const SOCIAL_COPY = {
  names: {
    subin: '이수빈',
    haerin: '정해린',
    minho: '강민호',
    doyun: '박도윤',
    yuna: '한유나',
  },
  seed: [
    ['3년차 백엔드, 이직 타이밍 고민돼요', '지금 회사에서 배울 건 다 배운 느낌인데, 연봉 협상 시즌까지 기다리는 게 나을까요? 비슷한 고민 해보신 분들 의견이 궁금해요.'],
    ['판교 점심 지도 만들어 봤어요', '회사 근처 다니면서 기록해 둔 곳들 공유해요. 국밥부터 샐러드까지 골고루 있어요! 혼밥하기 좋은 곳은 따로 표시해 뒀어요.'],
    ['Swift Concurrency 도입 후기', '레거시 콜백 코드를 async/await로 옮기면서 겪은 문제와 해결 방법을 정리했어요.'],
    ['프론트엔드 5년차, 커피챗 열어요', '이직 준비나 포트폴리오 고민 있으시면 편하게 신청해 주세요. 주 2회 저녁에 가능해요.'],
    ['재택 2년 해 보고 느낀 점', '집중은 잘 되는데 동료와의 거리감이 생기더라고요. 저희 팀이 해 본 방법들을 적어 봤어요.'],
    ['첫 퍼포먼스 광고 집행 회고', '예산 200만 원으로 2주 동안 돌려 본 결과를 공유해요. 생각보다 크리에이티브가 중요했어요.'],
  ],
  comments: {
    'c-1': '두 번째 국밥집 진짜 맛있어요. 11시 반 전에 가야 안 기다려요!',
    'c-2': '혼밥 표시 너무 좋아요. 저장해 둘게요.',
  },
  notFound: '게시물을 찾을 수 없어요',
} as const

export const MATERIALS_COPY = {
  bots: { moa: MOCK_MOAPAY, dotori: '도토리증권', nuriLong: '누리클라우드 플랫폼엔지니어링코리아 판교캠퍼스 유한회사' },
  files: {
    f0: '모아페이_지원동기_초안.pdf',
    f1: '김서준_백엔드_이력서.pdf',
    f1Long: '김서준_모아페이_백엔드엔지니어_지원서류_최종_진짜최종_v7_수정본.pdf',
    f2: '경력기술서_2026.pdf',
    f3: '파도AI_자기소개서_초안.pdf',
    f4: '포트폴리오_결제시스템.pdf',
    f5: '면접_예상질문_모아페이.pdf',
    f6: '졸업증명서.pdf',
    f7: '경력증명서_2025.pdf',
    d1: '김서준 기본 이력서',
  },
  bookmarks: {
    p1: [MOCK_MOAPAY, '백엔드 엔지니어'],
    p3: ['도토리증권', '서버 개발자'],
    p9: ['누리클라우드', '플랫폼 엔지니어'],
    'p-hanbit': ['한빛모빌리티', '데이터 엔지니어'],
    'p-sodam': ['소담헬스', '백엔드 개발자'],
    p14: ['파도AI', 'ML 플랫폼 엔지니어'],
    'p-nuri-senior': ['누리클라우드 플랫폼엔지니어링본부', '시니어 백엔드 엔지니어(결제·정산 플랫폼)'],
  },
  links: {
    l0: '누리클라우드 시니어 백엔드 엔지니어(결제·정산 플랫폼) 채용 페이지',
    l1: '김서준 GitHub',
  },
  gangnam: '서울 강남구',
} as const

export const BOT_STATUS_COPY = {
  queued: '대기 중',
  thinking: '생각 중',
  working: '요청을 살펴보는 중',
  waitingAnswer: '답을 기다리고 있어요',
  waitingConfirm: '확인을 기다리고 있어요',
} as const

export const BOT_CHAT_COPY = {
  reply: '정리했어요. 더 필요한 게 있으면 말해 주세요.',
  profileEdit: '프로필 수정',
} as const

export const BOT_LINK_PREVIEW = {
  company: MOCK_MOAPAY,
  title: '백엔드 엔지니어',
  location: '서울',
} as const

export const BOT_FIXTURE_COPY = {
  text: {
    'm-push-1': '이번 주에 마감되는 공고 알려 줘',
    'm-push-2': '모아페이 공고 마감이 이번 주 금요일이에요',
    'm-moa-1': '좋아요. 첫 번째부터 고쳐서 Push 프로필로 보여 주세요',
    'm-dotori-1': '도토리증권 서버 개발자 공고 요건을 읽고, 그동안의 모아페이 경력과 겹치는 부분을 정리했어요',
    'm-dotori-1:snippet': '…모아페이 경력과 겹치는 부분을 정리했어요',
    'm-dotori-2': '경력 섹션도 공고에 맞게 고쳐 줘',
    'm-pado-1': '파도AI 공고에 맞춰 지원 동기를 써 줘',
    'm-nuri-1': '자기소개서 초안을 한 번 더 다듬어 줘',
    'm-nuri-2': '자기소개서 초안 v2를 만들었어요',
    'm-hanbit-1': '면접 예상 질문 12개를 정리했어요',
    'm-sodam-1': '지원 동기 문단을 줄였어요',
    'm-nuri-l1': '경력 섹션을 공고 필수 요건에 맞춰 다시 써 줘',
    'm-hanbit-l1': '지원 동기 문단을 써 줘',
    'm-moa-l1': '자기소개서 4개 문항을 모두 글자 수 안으로 맞췄고, 맞춤법과 띄어쓰기까지 확인했어요',
    'm-sodam-l1': '면접 예상 질문 12개를 정리했어요',
    'm-bluesky-1': '지원 서류를 정리했어요',
    'm-viola-1': '지원 서류를 정리했어요',
    'm-redwood-1': '지원 서류를 정리했어요',
    'm-amber-1': '지원 서류를 정리했어요',
    'm-brown-1': '지원 서류를 정리했어요',
    'm-gray-1': '지원 서류를 정리했어요',
    'm-teal2-1': '지원 서류를 정리했어요',
    'm-sky2-1': '지원 서류를 정리했어요',
    limit: '공고 요건을 정리했어요',
  },
  names: {
    'b-moa': MOCK_MOAPAY,
    'b-dotori': '도토리증권',
    'b-pado': '파도AI',
    'b-nuri': '누리클라우드',
    'b-hanbit': '한빛모빌리티',
    'b-sodam': '소담헬스',
    'b-nuri:long': '누리클라우드 플랫폼엔지니어링코리아 판교캠퍼스 유한회사',
    'b-hanbit:long': '한빛모빌리티 자율주행 데이터플랫폼팀',
    'b-moa:long': MOCK_MOAPAY,
    'b-sodam:long': '소담헬스케어 디지털헬스연구소',
    'b-bluesky': '블루스카이',
    'b-viola': '비올라랩스',
    'b-redwood': '레드우드',
    'b-amber': '앰버소프트',
    'b-brown': '브라운커머스',
    'b-gray': '그레이로보틱스',
    'b-teal2': '청록데이터',
    'b-sky2': '하늘핀테크',
  },
  postings: {
    p1: '백엔드 엔지니어',
    p3: '서버 개발자',
    p9: '플랫폼 엔지니어',
    p14: 'ML 플랫폼 엔지니어',
  },
  limit: {
    'b-moa': { name: MOCK_MOAPAY, title: '백엔드 엔지니어' },
    'b-nuri': { name: '누리클라우드', title: '프론트엔드 개발자' },
    'b-hanbit': { name: '한빛모빌리티', title: '서버 개발자' },
  },
  cards: {
    'card-moa-edit': '고친 Push 프로필을 확인해 주세요',
    'card-hanbit-pick': '지원 동기 문단을 두 가지 버전으로 만들었어요. 제품 관점과 데이터 관점 중 어느 쪽으로 갈지 골라 주세요',
    outcome: '이 사이트를 열어도 될까요?',
  },
  options: { apply: '반영하기', keep: '그대로 두기', product: '제품 관점', data: '데이터 관점' },
  statuses: {
    fixingCareers: '경력 섹션 고치는 중',
    readingPosting: '공고 요건을 살펴보는 중',
    longRewrite: '경력 섹션에서 결제 승인 API 재설계 경험을 공고 필수 요건인 대용량 트래픽 처리 경험과 연결해서 다시 쓰는 중이에요',
  },
  designAsk: '모아페이 공고에 맞춰 경력 섹션을 고쳐 주세요',
  sources: { posting: '모아페이 채용 공고', document: '김서준_백엔드_이력서' },
  schedules: { 'sch-1': '새 공고 3개 찾아 줘', 'sch-2': '지원 현황 정리해 줘' },
} as const

export const BOT_STATE_COPY = {
  pageCard: {
    title: '모아페이 채용 페이지를 열어도 될까요?',
    summary: 'careers.moapay.co.kr · 공고 1개를 읽어요',
    once: '한 번 허용',
    always: '항상 허용',
    alwaysDesc: '이 Bot이 이 사이트를 읽을 때 다시 묻지 않아요',
    reject: '거절',
  },
  resume: {
    ask: '새 이력서 만들어 줘',
    draftIntro: '작성 중인 이력서 초안(v1)이 있어요.',
    reviewTitle: '첫 번째 초안(v1)이 확인을 기다리고 있어요.',
    review: '검토할게요',
    stop: '그만하기',
    continueTitle: '이어서 작성할까요?',
    continue: '이어서 작성하기',
    restart: '새로 시작하기',
  },
  thread: {
    longAnswer: '경력 섹션 3줄을 고쳤어요. 승인 API p95를 320ms에서 140ms로 줄인 내용을 맨 앞에 두고, 정산 지연 개선은 장애 대응 사례로 옮겼어요.\n- 대용량 트래픽 처리: 결제 승인 API 재설계로 근거 보강\n- Kafka 경험은 우대 요건이라 한 줄로 줄임',
    answer: 'Push 프로필 경력 섹션 3줄을 고쳤어요. 승인 API p95를 320ms에서 140ms로 줄인 내용을 맨 앞에 두었어요.',
    requirements: '모아페이 백엔드 엔지니어 공고 요건을 정리했어요. 필수 5개 중 4개는 Push 프로필에 이미 드러나 있고, **대용량 트래픽 처리 경험**만 근거가 약해요.\n- 결제 승인 API 재설계 경험을 처리량 수치와 함께 쓰기\n- 정산 배치 개선을 장애 대응 사례로 옮기기\n- Kafka 경험은 우대 요건이라 프로필에서 한 줄로 줄이기',
    ask: '좋아요. 첫 번째부터 고쳐 주세요',
  },
} as const

export const LINK_COPY = {
  lateAnswer: '경력 섹션 3줄을 고쳤어요. 승인 API p95를 320ms에서 140ms로 줄인 내용을 맨 앞에 두었어요.',
} as const

export const MOCK_FILES = {
  huge: { uri: 'file:///mock/포트폴리오_전체.pdf', name: '포트폴리오_전체.pdf', mimeType: 'application/pdf', size: 25_000_000, lastModified: 0 },
  career: { uri: 'file:///mock/경력기술서_결제플랫폼.pdf', name: '경력기술서_결제플랫폼.pdf', mimeType: 'application/pdf', size: 1_800_000, lastModified: 0 },
  resume: { uri: 'file:///mock/김서준_백엔드_이력서_2026.pdf', name: '김서준_백엔드_이력서_2026.pdf', mimeType: 'application/pdf', size: 2_400_000, lastModified: 0 },
  photo: { fileSize: 100_000, fallbackSide: 1024 },
  careerHeldAt: 0.61,
} as const

export const MOCK_CARDS_COPY = {
  draftV1: [
    '# 김서준 · 백엔드 개발자',
    '### 모아페이 · 백엔드 엔지니어 · 2022.03–현재',
    '• 결제 승인 API를 Kotlin·Spring으로 재설계, p95 응답 320ms → 140ms',
    '• Kafka 기반 결제 이벤트 파이프라인 구축',
    '> [초안 전체 보기](/docs/push/d1) ›',
  ],
  pageReadTrigger: '채용 페이지',
  pageReadTitle: (company: string) => `${company} 채용 페이지를 열어도 될까요?`,
  pageReadSummary: (host: string) => `${host} · 공고 1개를 읽어요`,
  awaiting: '확인을 기다리고 있어요',
  doneOffset: 2,
}

export const MOCK_PAGE_READ_OPTIONS: MockCard['options'] = [
  { id: 'approve', label: '한 번 허용' },
  { id: 'approve_always', label: '항상 허용', desc: '이 Bot이 이 사이트를 읽을 때 다시 묻지 않아요' },
  { id: 'reject', label: '거절' },
]

export const MOCK_REVIEW_DOC_LINES: readonly MockDiffLine[] = [
  { sign: '', text: '# 김서준' },
  { sign: '', text: '결제 시스템을 만드는 백엔드 개발자 · 4년차' },
  { sign: '', text: '## 소개' },
  { sign: '', text: '4년 동안 결제·정산 시스템을 설계하고 운영했어요.' },
  { sign: '-', text: '트래픽이 몰리는 기간에도 장애 없는 결제를 만드는 데 집중해 왔어요.' },
  { sign: '+', text: '피크 트래픽에서도 결제 승인 성공률 99.98%를 지켰어요.' },
  { sign: '', text: '## 경력' },
  { sign: '', text: '모아페이 · 백엔드 엔지니어 · 2022.03 – 현재' },
  { sign: '-', text: '결제 승인 API와 정산 배치를 맡고 있어요.' },
  { sign: '+', text: '결제 승인 API 재설계, p95 320ms → 140ms' },
  { sign: '+', text: '정산 배치 장애 대응, 실패율 2.1% → 0.3%' },
  { sign: '', text: 'Kafka 기반 결제 이벤트 파이프라인 구축' },
  { sign: '', text: '하루랩스 · 서버 개발자 · 2020.07 – 2022.02' },
  { sign: '', text: '주문·쿠폰 API 개발과 운영' },
  { sign: '', text: '## 기술 스택' },
  { sign: '-', text: 'Java · Spring Boot · MySQL · Kafka' },
  { sign: '+', text: 'Kafka · Kotlin · Spring Boot · MySQL' },
  { sign: '', text: '## 프로젝트' },
  { sign: '+', text: 'payment-retry-lab · 결제 재시도 큐' },
  { sign: '', text: '## 활동' },
  { sign: '-', text: '사내 개발 동아리 운영, 월간 세미나 12회 진행' },
  { sign: '+', text: '사내 개발 동아리 운영' },
]

export const MOCK_RUNS_COPY = {
  resume: '김서준_백엔드_이력서_2026.pdf',
  moa: '모아페이 · 백엔드 엔지니어',
  readProfile: '프로필 읽기',
  sortRequirements: '공고 요건 정리',
  fitScore: '적합도 계산',
  fixCareer: '경력 섹션 고치기',
  saveProfile: '프로필에 저장',
  readResume: '이력서 읽기',
  makeProfile: 'Push 프로필 만들기',
  filePage: 'A4 1쪽 · 186KB',
  writeCoverLetter: '자기소개서 초안 쓰기',
  jdKotlin: '필수 · Kotlin 또는 Java 4년 이상',
  jdSpring: '필수 · Spring Boot 운영',
  jdRdbms: '필수 · RDBMS 설계와 튜닝',
  jdTraffic: '필수 · 대용량 트래픽 처리',
  jdDomain: '필수 · 결제·정산 도메인 이해',
  jdPreferred: '우대 · Kafka · 장애 대응 · MSA',
  skimming: '훑어보는 중…',
  tailorIntro: '좋아요. 공고와 이력서를 비교해서 맞춤 초안을 만들어 볼게요.',
  readingPages: '쪽마다 읽는 중',
  resumeSummary: '2쪽 · 경력 2건, 프로젝트 5건, 링크 3개',
  readPosting: '공고 읽기',
  pullingRequirements: '필수·우대 요건을 뽑는 중',
  requirementCount: '필수 5개 · 우대 3개',
  readingDoc: '서류를 읽는 중',
  comparingStack: '기술 스택을 비교하는 중',
  comparingLevel: '경력 수준을 비교하는 중',
  fiveItems: '5개 항목',
  continued: '이어서',
  fitWeak: '6.9점 · 키워드와 도메인이 약해요',
  careerFixed: '경력 섹션을 공고에 맞게 고쳤어요. 적합도는 6.9 → 8.1로 올라요.',
  scribbling: '끄적이는 중…',
  editResume: '이력서 수정',
  careerMoa: '경력 · 모아페이',
  taskResult: '반영했어요 · 2줄 추가, 1줄 삭제',
  profileName: '김서준 · 백엔드 엔지니어',
  editProfile: '프로필 수정',
  profileCareer: 'Push 프로필 · 경력',
  extFile: '김서준_모아페이_백엔드.pdf',
  uploadedCareer: '올린 파일 · 경력',
  makePdf: 'PDF 만들기',
  modernTemplate: '모던 템플릿',
  savingProfile: 'Push 프로필에 저장하는 중…',
  tailorResume: '알겠어요. 할 일에 자기소개서를 넣고, 멈춘 곳부터 이어서 할게요.',
  refitting: '다시 맞춰보는 중…',
  resumeSummaryShort: '2쪽 · 경력 2건, 프로젝트 5건',
  lookGithub: 'GitHub 살펴보기',
  skimmingRepos: '저장소를 훑는 중',
  githubRetried: '시간이 오래 걸려서 한 번 더 시도했어요 · 저장소 3개만 읽었어요',
  careersPage: '회사 채용 페이지',
  readingBody: '본문을 읽는 중',
  loginRequired: '“자격 요건”은 로그인이 필요한 영역이라 읽지 못했어요.',
  missingRequirements: '나머지 내용으로 진행할 수 있지만, 자격 요건이 빠지면 적합도가 정확하지 않을 수 있어요.',
  whatNext: '어떻게 할까요?',
  pastePosting: '공고 내용을 붙여넣을게요',
  proceedAsIs: '이대로 진행해 주세요',
  pickPushPosting: 'Push 공고에서 고를게요',
  thinking: '생각하는 중…',
  askFirst: '좋아요! 시작하기 전에 하나만 여쭤볼게요.',
  howToProceed: '어떤 방식으로 진행할까요?',
  resumeFirst: '이력서부터 쓰기',
  experienceFirst: '경험부터 정리하기',
  stop: '그만하기',
  findMaterials: 'Push에 있는 자료부터 찾아볼게요.',
  findMaterialsTool: '자료 찾기',
  myDocsBookmarks: '마이 › 서류 · 북마크 공고',
  skimmingDocs: '서류와 북마크를 훑는 중',
  materialsFound: '이력서 3개 · 북마크 공고 2개 · GitHub 링크 1개',
  sortInput: '입력 정리',
  startAnalysis: '이대로 분석을 시작할까요?',
  start: '시작하기',
  changeMaterials: '자료 바꾸기',
  quit: '그만할게요',
  fitResume: '이 공고에 맞춰 이력서를 고칠까요?',
  fix: '고치기',
  feedbackOnly: '피드백만 받기',
  scoreOnly: '점수만 보기',
  weightedItems: '5개 항목 · 가중치 반영',
  fitPoints: '6.9점',
  analyzePosting: '공고 분석',
  reposRelevant: '저장소 12개 중 공고 관련 3개',
  repoFound: '이력서에 없는 저장소 **payment-retry-lab**을 찾았어요. 경험으로 넣을지 분석이 끝나면 여쭤볼게요.',
  pullingStack: '필수·우대 스택을 뽑는 중',
  fitting: '맞춰보는 중…',
  scoringItems: '항목별 점수를 내는 중',
  sortFeedback: '피드백 정리',
  postingVsResume: '공고 요건 ↔ 내 이력서',
  threeFixes: '고칠 점 3개',
  fixesIntro: '이 공고 기준으로 고칠 점이에요.',
  applyFeedback: '피드백을 반영해서 수정할까요?',
  edit: '수정하기',
  keepAsIs: '그대로 둘게요',
  draftExists: '작성 중인 이력서 초안(v1)이 있어요.',
  continueDraft: '이어서 작성할까요?',
  continueWriting: '이어서 작성하기',
  startOver: '새로 시작하기',
  pondering: '궁리하는 중…',
  strategy: '전략 세우기',
  postingVsCareer: '공고 요건 ↔ 내 경력',
  planningSections: '섹션마다 할 일을 정하는 중',
  strategySummary: '섹션 5개 · 추가할 키워드 4개',
  fixPlan: '이렇게 고칠게요.',
  writeDraftAsk: '이 전략대로 초안을 쓸까요?',
  writeDraft: '초안 쓰기',
  viewFeedback: '피드백만 보기',
  sectionSummary: '요약',
  sectionCareer: '경력',
  sectionProjects: '프로젝트',
  sectionSkills: '기술 스택',
  sectionEducation: '학력',
  writingCareer: '경력 섹션을 쓰는 중',
  draftCareer: '이력서 v1 · 경력',
  draftMade: '첫 번째 초안(v1)을 만들었어요.',
  draftApi: '• 승인 API 성과를 숫자로 강조했어요',
  draftProject: '• 프로젝트 payment-retry-lab을 넣었어요',
  draftKafka: '• Kafka를 기술 스택 맨 앞으로 옮겼어요',
  draftClub: '• 사내 동아리 활동은 줄였어요',
  draftV1: '이력서 v1',
  draftShape: '1쪽 · 섹션 5개 · 말투 그대로',
  reviewingDraft: '초안을 검토하는 중',
  boosting: '점수 올리는 중…',
  boost1: '점수 올리기 1회',
  keyword: '키워드',
  addingKeywords: '키워드를 넣는 중',
  boost1Result: '6.9 → 7.5 · 정산 배치, 장애 대응을 경력 문장에 넣었어요',
  boost2: '점수 올리기 2회',
  quantifying: '성과를 숫자로 쓰는 중',
  boost2Result: '7.5 → 8.0 · 승인 API 성과를 숫자로 보여 줬어요',
  boost3: '점수 올리기 3회',
  domain: '도메인',
  rewritingDomain: '도메인 맥락을 다시 쓰는 중',
  boost3Result: '8.0 → 8.3 · payment-retry-lab을 정산 맥락으로 고쳤어요',
  boostAgainAsk: '점수를 한 번 더 올릴까요?',
  boostAgain: '한 번 더 올리기',
  stopHere: '여기서 멈추기',
  pickTemplate: '템플릿을 골라 주세요. 처음이라면 클래식을 추천해요.',
  pickDesign: '디자인 고르기',
  verifiedPickDesign: '검증을 마쳤어요. 디자인을 골라 주세요.',
  qualityDone: '품질 검사를 마치고 추천 수정까지 반영했어요.',
  qualityTypo: '• 오타: 트랜젝션 → 트랜잭션',
  qualityDate: '• 날짜: 2022.04 → 2022.03',
  qualityDots: '• 가운데점(·) 나열을 쉼표로',
  qualityTense: '• 경력 본문의 현재형 문장 2곳',
  qualityTone: '• 말투를 “~했습니다”로 통일',
  checking: '검사하는 중…',
  qualityCheck: '품질 검사',
  qualityScope: '오타 · 문법 · 말투 · ATS',
  readingSentences: '문장을 하나씩 보는 중',
  qualityCount: '바로 고친 것 2개 · 추천 3개',
  qualityApplied: '추천 수정 3곳도 반영했어요',
  designNext: '이제 디자인을 고를게요.',
  organizing: '정리하는 중…',
  applyDesign: '디자인 적용',
  modern: '모던',
  designShape: 'A4 1쪽 · 여백과 줄 간격 맞춤',
  profilePhoto: '프로필 사진',
  myProfile: '마이 › 프로필',
  photoPlacement: '헤더 왼쪽 원형 80px',
  pushProfile: 'Push 프로필',
  saved: '저장했어요',
  dissecting: '공고 뜯어보는 중…',
  pullingRequiredStack: '필수 스택을 뽑는 중',
  requiredStack: '필수 스택 5개 · 서비스 도메인: 결제·정산',
  pickDirection: '공고에 필요한 경험을 만들 방향을 골라 주세요.',
  experienceHow: '어떤 방식으로 경험을 만들까요?',
  makeBottleneck: '병목 만들기',
  preventProblem: '문제 예방하기',
  bottleneckLevel: '병목 강도를 어느 정도로 할까요?',
  lightLimit: '가벼운 제약',
  midLimit: '중간 제약',
  strongLimit: '강한 제약',
  whichPosting: '어떤 공고에 지원하실 건가요? 공고 링크를 보내 주시면 그 회사에 맞춰 고칠게요. 공고 없이 다듬기만 해도 돼요.',
  preventPerformance: '성능',
  preventSecurity: '보안',
  preventScale: '확장성',
  preventStability: '안정성',
  preventMaintenance: '유지보수',
  preventIntegrity: '데이터 무결성',
  preventAsk: '어떤 문제를 예방할까요?',
  planning: '기획하는 중…',
  verifyDirection: '방향 검증',
  fiveCriteria: '5개 기준',
  checkingRelevance: '공고 연관성을 보는 중',
  verifyPassed: '공고 연관성·임팩트·실현 가능성 모두 통과',
  blueprintsMade: '프로젝트 기획서 4개를 만들었어요.',
  blueprintAsk: '어떤 프로젝트를 구현할까요?',
  bpRetryQueue: '결제 승인 재시도 큐',
  bpParallelBatch: '정산 배치 병렬화',
  bpOutbox: '결제 이벤트 아웃박스',
  bpRateLimiter: '가맹점 API 레이트 리미터',
  build: '구현하기',
  preparingApply: '지원 준비하는 중…',
  saveToDocs: '내 서류에 저장',
  saving: '저장하는 중',
  apply: '지원하기',
  awaitingConfirm: '확인을 기다리는 중',
  close: '닫기',
  genericIntro: '알겠어요. 필요한 자료부터 살펴볼게요.',
  sortRequest: '요청 정리',
  splittingTasks: '할 일을 나누는 중',
  tasksSplit: '할 일 3개로 나눴어요',
  genericDone: '정리했어요. 더 필요한 게 있으면 말해 주세요.',
  profileChangeHeadline: '결제·정산 시스템을 만드는 시니어 백엔드 개발자',
  profileChangeReply: '한 줄 소개를 바꿨어요.',
  editingProfile: '프로필을 고치는 중',
  leftAsIs: '그대로 뒀어요',
  editSkipped: '이 수정은 적용하지 않았어요.',
  pastePostingAsk: '공고 본문을 붙여넣어 주세요. 받는 대로 이어서 할게요.',
  pickBookmark: '북마크한 공고 중에서 골라 주세요. @언급으로 불러올 수 있어요.',
  bye: '알겠어요. 필요할 때 다시 불러 주세요.',
  scoreOnlyReply: '적합도는 6.9점이에요. 필요하면 언제든 고쳐 드릴게요.',
  resumeWhereStopped: '멈춘 곳부터 이어서 할게요.',
  feedbackOnlyReply: '피드백만 정리해 드릴게요. 초안은 쓰지 않았어요.',
  boostMaxed: '최대 5번까지 올렸어요.',
  projectPicked: '좋아요. 고른 프로젝트로 이어갈게요.',
  applied: '지원했어요',
  appliedReply: '지원했어요. 내 활동에서 진행 상황을 볼 수 있어요.',
  notApplied: '지원하지 않았어요',
  takeYourTime: '천천히 보고 말해 주세요.',
  verifying: '검증하는 중…',
  verifyFailed: '방향 검증을 통과하지 못했어요.',
  retry: '다시 시도',
  changeDirection: '방향 바꾸기',
  autoPickIntro: '모던 템플릿으로 만들고, 경력 섹션부터 고칠게요.',
  appliedRecord: '모아페이에 지원했어요.\n[이동하기](/my)',
  resumeSummaryTiny: '2쪽 · 경력 2건',
  awaitReply: '경력 섹션을 이렇게 바꿀게요. 승인 API 성과를 숫자로 보여 주고, Kafka 경험을 맨 앞으로 옮겨요.',
  motivationAsk: '지원 동기 첫 문장',
  productAngle: '제품 관점',
  dataAngle: '데이터 관점',
  typeMyself: '직접 입력할게요',
  openCareersPage: '채용 페이지 열기',
  openCareersAsk: 'careers.moapay.co.kr를 열어도 될까요?',
  disconnected: '연결이 끊겼어요',
  findFixes: '고칠 점 찾기',
  revisedFile: '김서준_백엔드_이력서_수정본.pdf',
  promptUseResume: '1번, 지금 이력서로 할게요',
  promptInputs: '이력서 · 자료 2개 · 말투 그대로',
  promptTailor: '네, 맞춰서 고쳐 주세요',
  promptWrite: '네, 써 주세요',
  promptClassic: '클래식으로 만들기',
  promptMidLimit: '중간 제약으로',
  promptBlueprints: '기획서 보여 줘',
  heldThinking: '생각 중',
  heldWorking: '공고 요건을 읽는 중',
  heldQueue: '순서를 기다리는 중 · 앞에 작업 1개',
  heldLong: '공고 읽는 중',
  boostStuck: '더 올리기 어려워서 여기서 멈출게요.',
  promptQuality: '품질 검사로 넘어가기',
  promptDesign: '2개 반영하고 디자인으로',
  promptStart: '네, 시작해 주세요',
  promptFeedback: '피드백만 받을게요',
  promptContinue: '좋아요, 계속해 주세요',
  promptExperience: '필요한 프로젝트 경험까지 만들어 주세요',
  checkingDeadlines: '북마크 마감일 보는 중',
  deadlineList: '이번 주 안에 마감되는 북마크가 4개예요.\n• 파도AI · 데이터 분석가 · D-2 · 서류가 없어요\n• 도토리증권 · 서버 개발자 (Go) · D-4 · 서류가 준비됐어요\n• 그린티켓 · 그로스 마케터 · D-6 · 서류가 없어요\n• 새벽마켓 · ML 엔지니어 · D-7 · 초안이 있어요',
  deadlinePlan: '\n\n준비할 일이에요.\n1. 파도AI는 이틀 남았으니 오늘 서류부터 만들어요.\n2. 도토리증권은 준비한 서류로 지원만 하면 돼요.\n3. 그린티켓은 서류를 만들고 새벽마켓은 초안을 마무리해요.',
  promptFixDoc: '이 서류를 고쳐 줘',
  savedToDocs: '저장했어요 · 마이 › 서류',
  editLines: (added: number, removed: number) => `${added}줄 추가, ${removed}줄 삭제`,
  editTitle: (added: number, removed: number) => `${added}줄을 더하고 ${removed}줄을 뺐어요`,
  inputSummary: (resume: string, posting: string) => `이력서 **${resume}**\n공고 **${posting}**\nGitHub **github.com/seojun-kim** · 말투 **그대로**`,
  draftLink: (doc: string) => `[이력서 초안 v1](/docs/push/${doc}) · 미리보기`,
  applyAsk: (posting: string) => `${posting} (Kotlin·Spring)에 지원할까요?`,
} as const

export const MOCK_RUNS_MATCH = {
  apply: /지원해|^apply$/,
  save: /저장해/,
  fail: /실패|채용 페이지|^fail$/,
  make: /만들어 주세요|^make resume$/,
  autoPick: /push 프로필 만들어 줘/,
  awaitReply: /경력 섹션을 공고에 맞게/,
  tailor: /맞춰|고쳐|^tailor/,
} as const

export const MOCK_RUN_WAIT = {
  tick: 100,
  quick: 200,
  beat: 300,
  pause: 400,
  ask: 500,
  say: 600,
  think: 700,
  save: 900,
  work: 1200,
  tool: 1300,
  read: 1400,
  scan: 1500,
  retry: 2000,
  dwell: 8000,
  autoPickExtra: 12_000,
  ultraOpenExtra: 4000,
  qualityHold: 10_000,
  qualityLater: 15_000,
  jdRunHold: 20_000,
  reviewHold: 60_000,
  hold: 150_000,
} as const

export const MOCK_RUN_SCRIPT = {
  doc: 'd1',
  thinkSeconds: 6,
  requestPreview: 24,
  coverLetterAt: 4,
} as const

export const MOCK_RUN_PREFIX = { run: 'run:', once: 'run1:' } as const

export const MOCK_CHAT_COPY = {
  busyPrompt: '도토리증권 공고도 맞춰 줘',
  linkInvalid: '링크 주소를 확인해 주세요',
  careerFirst: '경력 섹션부터 공고에 맞게 고쳐 볼게요.',
} as const

export const MOCK_CHAT_CREDITS = { proTotal: 5000, proUsed: 3200, ultraTotal: 20_000, ultraUsed: 12_800 } as const

export const MOCK_CHAT_USAGE = {
  byBot: [
    { name: '모아페이', percent: 28 },
    { name: 'Push Bot', percent: 18 },
    { name: '도토리증권', percent: 10 },
    { name: '파도AI', percent: 8 },
  ],
  spent: [
    { name: '모아페이', percent: 44 },
    { name: 'Push Bot', percent: 28 },
    { name: '도토리증권', percent: 16 },
    { name: '파도AI', percent: 12 },
  ],
} as const

export const MOCK_CHAT_TIME = { minuteMs: 60_000 } as const

export const MOCK_CHAT_RUN = { resumableBot: 'b-dotori', retryAfterSec: 12 } as const

export const MOCK_ERROR_CODE = {
  notFound: 'NOT_FOUND',
  validation: 'VALIDATION',
  queueBusy: 'QUEUE_BUSY',
  insufficientCredits: 'INSUFFICIENT_CREDITS',
} as const

export const MOCK_HTTP_STATUS = { created: 201, notFound: 404, invalid: 422 } as const

export const MOCK_CHAT_LINKS: readonly MockLinkRow[] = [
  { id: 'l1', kind: 'job', url: 'https://careers.moapay.kr/jobs/1182', title: '모아페이 · 결제 플랫폼 시니어 엔지니어', status: 'READ', fitCount: 2, aiRead: true, agoMin: 60 },
  { id: 'l2', kind: 'job', url: 'https://nuricloud.career.greetinghr.com', title: '누리클라우드 · 백엔드 개발자', status: 'READ', fitCount: 0, aiRead: true, agoMin: 300 },
  { id: 'l3', kind: 'job', url: 'https://wanted.co.kr/wd/231877', title: '그린티켓 · 플랫폼 엔지니어', status: 'READING', fitCount: 0, aiRead: true, agoMin: 5 },
  { id: 'l4', kind: 'github', url: 'https://github.com/seojun-kim', title: 'seojun-kim', status: null, fitCount: 0, aiRead: true, agoMin: 9000 },
  { id: 'l5', kind: 'github', url: 'https://github.com/seojun-kim/settle-pipeline', title: 'settle-pipeline', status: null, fitCount: 0, aiRead: true, agoMin: 8000 },
  { id: 'l6', kind: 'portfolio', url: 'https://seojun.notion.site', title: '김서준 포트폴리오', status: null, fitCount: 0, aiRead: false, agoMin: 20000 },
  { id: 'l7', kind: 'blog', url: 'https://velog.io/@seojun/p95', title: '결제 승인 API p95 절반 아래로 줄이기', status: null, fitCount: 0, aiRead: false, agoMin: 30000 },
]

export const MOCK_QUICK_STARTS: Record<string, QsData> = {
  link: { items: [], doc: MOCK_RUNS_COPY.resume },
  match: { items: [], chips: ['개발 · 백엔드', '경력 4–6년', '서울', 'Kotlin', 'Spring Boot'] },
  fit: {
    segments: ['북마크 4', '최근 본 공고'],
    items: [
      { id: 'p-moa', over: '모아페이', title: '백엔드 엔지니어 (Kotlin·Spring)', sub: '서울 강남구 · 4–6년', logo: { text: '모', color: '#1F3A8A' }, selected: true },
      { id: 'p-raon', over: '라온헬스', title: '안드로이드 개발자', sub: '서울 강남구 · 1–3년', logo: { text: '라', color: '#364FC7' } },
      { id: 'p-star', over: '별빛게임즈', title: 'DevOps 엔지니어', sub: '성남 판교 · 4–6년', logo: { text: '별', color: '#1864AB' } },
      { id: 'p-sae', over: '새벽마켓', title: 'ML 엔지니어', sub: '서울 성수동 · 4–6년', logo: { text: '새', color: '#C2255C' } },
      { id: 'r-nuri', over: '누리클라우드', title: '프론트엔드 개발자', sub: '서울 마포구 · 1–3년', logo: { text: '누', color: '#2B8A3E' }, seg: 1 },
      { id: 'r-green', over: '그린티켓', title: '플랫폼 엔지니어', sub: '서울 성동구 · 4–6년', logo: { text: '그', color: '#E67700' }, seg: 1 },
    ],
    doc: MOCK_RUNS_COPY.resume,
  },
  gap: {
    segments: ['북마크 4', '최근 본 공고'],
    items: [
      { id: 'p-moa', over: '모아페이', title: '백엔드 엔지니어 (Kotlin·Spring)', sub: '서울 강남구 · 4–6년', logo: { text: '모', color: '#1F3A8A' }, selected: true },
      { id: 'p-raon', over: '라온헬스', title: '안드로이드 개발자', sub: '서울 강남구 · 1–3년', logo: { text: '라', color: '#364FC7' } },
      { id: 'p-star', over: '별빛게임즈', title: 'DevOps 엔지니어', sub: '성남 판교 · 4–6년', logo: { text: '별', color: '#1864AB' } },
      { id: 'p-sae', over: '새벽마켓', title: 'ML 엔지니어', sub: '서울 성수동 · 4–6년', logo: { text: '새', color: '#C2255C' } },
      { id: 'r-nuri', over: '누리클라우드', title: '프론트엔드 개발자', sub: '서울 마포구 · 1–3년', logo: { text: '누', color: '#2B8A3E' }, seg: 1 },
      { id: 'r-green', over: '그린티켓', title: '플랫폼 엔지니어', sub: '서울 성동구 · 4–6년', logo: { text: '그', color: '#E67700' }, seg: 1 },
    ],
    doc: MOCK_RUNS_COPY.resume,
  },
  boost: {
    items: [
      { id: 'p-moa', over: '모아페이', title: '백엔드 엔지니어 (Kotlin·Spring)', sub: '서울 강남구 · 4–6년', logo: { text: '모', color: '#1F3A8A' }, selected: true },
    ],
    doc: MOCK_RUNS_COPY.resume,
  },
  status: {
    segments: ['진행 중 4', '전체 6'],
    items: [
      { id: 's-moa', over: '모아페이', title: '결제 플랫폼 시니어 엔지니어', sub: '', logo: { text: '모', color: '#1F3A8A' }, badge: { label: '면접' }, selected: true },
      { id: 's-dotori', over: '도토리증권', title: '서버 개발자 (Go)', sub: '', logo: { text: '도', color: '#343A40' }, badge: { label: '서류' }, selected: true },
      { id: 's-star', over: '별빛게임즈', title: 'DevOps 엔지니어', sub: '', logo: { text: '별', color: '#1864AB' }, badge: { label: '지원함' }, selected: true },
      { id: 's-raon', over: '라온헬스', title: '백엔드 개발자 (Java)', sub: '', logo: { text: '라', color: '#364FC7' }, badge: { label: '합격', solid: true } },
      { id: 's-moa', over: '모아페이', title: '결제 플랫폼 시니어 엔지니어', sub: '', logo: { text: '모', color: '#1F3A8A' }, badge: { label: '면접' }, seg: 1, selected: true },
      { id: 's-dotori', over: '도토리증권', title: '서버 개발자 (Go)', sub: '', logo: { text: '도', color: '#343A40' }, badge: { label: '서류' }, seg: 1, selected: true },
      { id: 's-star', over: '별빛게임즈', title: 'DevOps 엔지니어', sub: '', logo: { text: '별', color: '#1864AB' }, badge: { label: '지원함' }, seg: 1, selected: true },
      { id: 's-raon', over: '라온헬스', title: '백엔드 개발자 (Java)', sub: '', logo: { text: '라', color: '#364FC7' }, badge: { label: '합격', solid: true }, seg: 1 },
      { id: 'a-nuri', over: '누리클라우드', title: '백엔드 개발자', sub: '', logo: { text: '누', color: '#2B8A3E' }, badge: { label: '불합격' }, seg: 1 },
      { id: 'a-pado', over: '파도AI', title: '데이터 엔지니어', sub: '', logo: { text: '파', color: '#862E9C' }, badge: { label: '지원 취소' }, seg: 1 },
    ],
  },
  calendar: {
    items: [
      { id: 'e1', title: '파도AI · 데이터 분석가', sub: '23:59 마감', date: { dow: '목', day: '22', color: 'red' }, badge: { label: '마감' } },
      { id: 'e2', title: '모아페이 · 1차 면접', sub: '오후 2:00 · 화상', date: { dow: '금', day: '23', color: 'orange' }, badge: { label: '면접' } },
      { id: 'e3', title: '이하은 님과 커피챗', sub: '오전 11:00 · 강남역', date: { dow: '일', day: '25', color: 'green' }, badge: { label: '커피챗' } },
    ],
  },
  hub: {
    doc: MOCK_RUNS_COPY.resume,
    items: [
      { id: 'headline', title: '헤드라인', sub: '한 줄 소개', selected: true },
      { id: 'intro', title: '소개', sub: '3~4문장', selected: true },
      { id: 'careers', title: '경력', sub: '2건' },
      { id: 'skills', title: '기술 스택', sub: '6개' },
    ],
  },
  exp: {
    items: [
      { id: 'kafka', title: 'Kafka 운영 경험', sub: '컨슈머 지연·재처리를 다뤄 본 근거', meta: '모아페이 백엔드 · 우대 사항', selected: true },
      { id: 'load', title: '대용량 부하 테스트', sub: '초당 1만 건 이상 처리한 기록', meta: '도토리증권 서버 · 자격 요건' },
    ],
  },
  reply: {
    items: [
      { id: 'o1', title: '오지현', sub: '모아페이 · 결제 플랫폼팀 채용 담당', avatar: { text: '지현', color: '#E8590C' }, badge: { label: '새 제안' }, meta: '2시간 전', body: '결제 플랫폼팀 시니어 포지션으로 커피챗 어떠세요?' },
      { id: 'o2', title: '박도윤', sub: '하루랩스 · iOS 개발자', avatar: { text: '도윤', color: '#0C8599' }, badge: { label: '새 제안' }, meta: '어제', body: '주말 사이드 프로젝트를 같이 하실 백엔드 개발자를…' },
      { id: 'o3', title: '최지우', sub: '파도AI · 데이터 엔지니어', avatar: { text: '지우', color: '#5F3DC4' }, meta: '10월 14일', body: '정산 데이터 파이프라인 경험을 듣고 싶어요.' },
      { id: 'o4', title: '윤서아', sub: '그린티켓 · 플랫폼팀 리드', avatar: { text: '서아', color: '#C2255C' }, meta: '10월 9일', body: '플랫폼 엔지니어 포지션을 같이 이야기해 보고 싶어요.' },
      { id: 'o5', title: '강민호', sub: '누리클라우드 · 인프라 엔지니어', avatar: { text: '민호', color: '#2B8A3E' }, meta: '10월 2일', body: '쿠버네티스 운영 경험이 궁금해요.' },
    ],
  },
  coffee: {
    segments: ['팔로잉 18', '허브 추천'],
    items: [
      { id: 'f1', title: '이하은', sub: 'React로 사용자 경험을 다듬어요', avatar: { text: '하은', color: '#0C8599' }, selected: true },
      { id: 'f2', title: '김태윤', sub: '결제 시스템을 만드는 백엔드 개발자', avatar: { text: '태윤', color: '#3B5BDB' } },
      { id: 'f3', title: '최지우', sub: '데이터 파이프라인 · Spark · Airflow', avatar: { text: '지우', color: '#5F3DC4' } },
      { id: 'h1', title: '정민서', sub: '정산 시스템을 운영하는 백엔드 리드', avatar: { text: '민서', color: '#2F9E44' }, seg: 1 },
      { id: 'h2', title: '한유진', sub: 'Kafka와 이벤트 설계를 좋아해요', avatar: { text: '유진', color: '#E8590C' }, seg: 1 },
    ],
  },
  post: {
    items: [
      { id: 'p1', title: '결제 승인 API p95를 절반 아래로 줄인 이야기', sub: '개발 · 이력서 경력에서', selected: true },
      { id: 'p2', title: '4년차 백엔드 이직 준비 후기', sub: '커리어 · 지원 현황에서' },
      { id: 'p3', title: 'Kafka 정산 파이프라인 만들어 본 후기', sub: '개발 · 역량 보완 프로젝트에서' },
      { id: 'p4', title: '결제 장애 대응 매뉴얼을 만든 이유', sub: '개발 · 이력서 경력에서' },
      { id: 'p5', title: '면접에서 받은 질문 정리', sub: '커리어 · 지원 현황에서' },
    ],
  },
}

export const MOCK_CHAT_DOCS = {
  resume: { size: 2_400_000, createdAt: '2026-10-12T09:00:00+09:00' },
  career: { fileName: '경력기술서_모아페이.docx', size: 640_000, createdAt: '2026-09-28T09:00:00+09:00' },
  portfolio: { fileName: '포트폴리오_결제시스템.pdf', size: 8_100_000, createdAt: '2026-08-03T09:00:00+09:00' },
  tailored: { fileName: '모아페이_맞춤_이력서_v2.pdf', size: 186_000, agoMin: 10 },
} as const

export const MOCK_OLDER_CURSOR = '1000'

export const MOCK_A2UI_V1 = '1.0' as const

export const MOCK_SURFACE = { confirmButtons: 2 } as const

export const MOCK_RUN_SCORE_CHANGE = '6.9 → 8.1'
