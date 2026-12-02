import type {
  Profile,
  ProfileChange,
} from '@push/api-client'
import { ME_PROFILE_COPY, MOCK_ME_NAME, MOCK_MOAPAY } from './constants'
import { MOCK_USER_ID, mock } from './server'
import { ago, D, notFound } from './me-base'
import type { MockProfileChange as Change, MockProfilePatch, MockProfileState } from './types'

const state: MockProfileState = {
  profile: {
    userId: MOCK_USER_ID,
    displayName: MOCK_ME_NAME,
    avatarUrl: null,
    headline: ME_PROFILE_COPY.headline,
    jobCategory: 'dev',
    tenureYears: 4,
    careerStatus: 'seeking',
    openToOffers: true,
    intro: ME_PROFILE_COPY.intro,
    careers: [
      {
        company: MOCK_MOAPAY,
        role: ME_PROFILE_COPY.moaRole,
        startedOn: '2022-03',
        endedOn: null,
        description: ME_PROFILE_COPY.moaDescription,
      },
      {
        company: ME_PROFILE_COPY.haru,
        role: ME_PROFILE_COPY.haruRole,
        startedOn: '2021-01',
        endedOn: '2022-02',
        description: '',
      },
    ],
    skills: ['Kotlin', 'Spring Boot', 'JPA', 'MySQL', 'Kafka'],
    followerCount: 12,
    followingCount: 18,
    postCount: 8,
    resumeSourceId: 's1',
    updatedAt: ago(D),
  },
}

export const following = new Set<string>()
export const myProfile = () => state.profile
export const patchProfile = (patch: Partial<Profile>) => {
  state.profile = { ...state.profile, ...patch }
}
export const longIntro = () => {
  if (!state.profile.intro.includes(ME_PROFILE_COPY.introMore)) state.profile = { ...state.profile, intro: `${state.profile.intro}\n\n${ME_PROFILE_COPY.introMore}` }
}
mock('GET', 'me/profile', () => ({ data: state.profile }))
mock('PATCH', 'me/profile', ({ body }) => {
  const { avatarKey, ...patch } = body as MockProfilePatch
  state.profile = {
    ...state.profile,
    ...patch,
    ...(avatarKey ? { avatarUrl: `https://picsum.photos/seed/${avatarKey}/200` } : {}),
    updatedAt: new Date().toISOString(),
  }
  return { data: state.profile }
})

const changes = new Map<string, Change>()

export const botProfileChange = (headline: string): string => {
  const id = `chg-${changes.size + 1}`
  changes.set(id, { before: { headline: state.profile.headline }, undone: false, createdAt: new Date().toISOString() })
  state.profile = { ...state.profile, headline, updatedAt: new Date().toISOString() }
  return id
}

mock('GET', 'me/profile/changes/:id', ({ params }) => {
  const c = changes.get(params.id!)
  if (!c) return notFound
  const data: ProfileChange = { id: params.id!, fields: Object.keys(c.before), undone: c.undone, createdAt: c.createdAt }
  return { data }
})
mock('POST', 'me/profile/changes/:id/undo', ({ params }) => {
  const c = changes.get(params.id!)
  if (!c) return notFound
  if (c.undone) return { status: 409, body: { error: { code: 'CONFLICT', message: 'change already undone' } } }
  c.undone = true
  state.profile = { ...state.profile, ...c.before, updatedAt: new Date().toISOString() }
  return { data: state.profile }
})
