import { describe, expect, it } from 'vitest'
import { themeMode } from '@/theme/mode'
import { profileConvertBody } from '../api/schemas'
import {
  AGENT_NOTE,
  AGENT_TITLE,
  CALENDAR_ADD,
  careerDeleteCopy,
  DOC_TO_PROFILE_COPY,
  INTERVIEW_PREP,
  LANGS,
  MAX_BYTES,
  NOTIFICATION_ROWS,
  OFFER_DECLINE,
  OFFER_EMPTY_ACTION,
  OFFER_FAIL,
  OFFER_FAIL_LINE,
  PREVIEW_HEADINGS,
  REFERENCE_LABEL,
  REFERENCE_SUB,
  RESTORE_PURCHASES_LABEL,
  SET_BASE_COPY,
  SIZE_LIMIT,
  SKILL_ORDER_HINT as skillOrderHint,
  THEME_CHOICES,
  WITHDRAW_BODY,
} from '../constants'
import {
  careerDeleteBody,
  careerRowLabel,
  commentedSee,
  contactRowLabel,
  deleteDocCopy,
  emptyCta,
  followerSee,
  followMatches,
  followSeeAll,
  hideCompanyLabel,
  postsSeeAll,
  profileCountLabels,
  pushCardLines,
  pushSeeAll,
  showViewCount,
  stageFlow,
  themeRowLabel,
  toneRowLabel,
} from './index'
import { TEST_COPY } from '../__tests__/constants'
import { CANCEL_LABEL, CLOSE_LABEL } from '@/shared/components/constants'


describe('my screen rules', () => {
  it('shows following, follower, and post counts', () => {
    expect(profileCountLabels({ followingCount: 18, followerCount: 12, postCount: 8 })).toEqual({
      following: { count: 18, label: TEST_COPY.following },
      followers: { count: 12, label: TEST_COPY.followers },
      posts: { count: 8, label: TEST_COPY.posts },
    })
    expect(profileCountLabels({})).toEqual({
      following: { count: 0, label: TEST_COPY.following },
      followers: { count: 0, label: TEST_COPY.followers },
      posts: { count: 0, label: TEST_COPY.posts },
    })
  })

  it('tells the skill order as a long-press that moves the skill forward', () => {
    expect(skillOrderHint).toBe(TEST_COPY.skillOrderHint)
  })

  it('keeps the application record when a file is deleted, and uses the delete label', () => {
    expect(deleteDocCopy(TEST_COPY.careerPdf)).toEqual({
      title: TEST_COPY.deleteDocTitle,
      body: TEST_COPY.deleteDocBody,
      confirm: TEST_COPY.delete,
      cancel: CANCEL_LABEL,
      toast: TEST_COPY.docDeleted,
      undo: TEST_COPY.undo,
      failed: TEST_COPY.docDeleteFailed,
    })
    expect(deleteDocCopy(TEST_COPY.portfolio).body.startsWith(TEST_COPY.portfolioPrefix)).toBe(true)
  })

  it('confirms a career delete and offers undo', () => {
    expect(careerDeleteCopy).toEqual({
      title: TEST_COPY.deleteCareerTitle,
      confirm: TEST_COPY.delete,
      toast: TEST_COPY.careerDeleted,
      undo: TEST_COPY.undo,
    })
    expect(careerDeleteBody({ company: TEST_COPY.moapay, role: TEST_COPY.backendEngineer })).toBe(
      TEST_COPY.careerDeleteBodyFull,
    )
    expect(careerDeleteBody({ company: TEST_COPY.moapayPadded, role: '' })).toBe(TEST_COPY.careerDeleteBodyCompany)
    expect(careerDeleteBody({ company: '', role: '' })).toBe(TEST_COPY.careerDeleteBodyEmpty)
  })

  it('keeps the known size-limit sentences', () => {
    const mb = MAX_BYTES / (1024 * 1024)
    expect(SIZE_LIMIT).toEqual({
      title: `${mb}${TEST_COPY.sizeLimitTitleSuffix}`,
      body: TEST_COPY.sizeLimitBody,
    })
    expect(mb).toBe(20)
  })

  it('converts a document to an application profile and sends no target', () => {
    expect(profileConvertBody()).toEqual({})
    expect(Object.keys(profileConvertBody())).not.toContain('target')
  })

  it('says a converted file becomes a separate application profile and leaves the base profile alone', () => {
    expect(DOC_TO_PROFILE_COPY.body).toContain(TEST_COPY.baseProfileUnchanged)
  })

  it('asks before setting the application profile as the base profile', () => {
    expect(SET_BASE_COPY).toEqual({
      action: TEST_COPY.setBaseAction,
      close: CLOSE_LABEL,
      confirm: TEST_COPY.apply,
      body: TEST_COPY.setBaseBody,
    })
  })

  it('names the follow and post see-all rows', () => {
    expect(followSeeAll(18)).toBe(TEST_COPY.followSeeAll18)
    expect(followerSee(12)).toBe(TEST_COPY.followerSee12)
    expect(postsSeeAll(8)).toBe(TEST_COPY.postsSeeAll8)
    expect(commentedSee(9)).toBe(TEST_COPY.commentedSee9)
    expect(pushSeeAll(5)).toBe(TEST_COPY.pushSeeAll5)
  })

  it('filters following by name or job', () => {
    const people = [
      { displayName: TEST_COPY.leeSubin, headline: TEST_COPY.backendDeveloper },
      { displayName: TEST_COPY.kimSeojun, headline: TEST_COPY.productDesigner },
    ]
    expect(followMatches(people, '')).toEqual(people)
    expect(followMatches(people, TEST_COPY.backend).map((p) => p.displayName)).toEqual([TEST_COPY.leeSubin])
    expect(followMatches(people, TEST_COPY.seojun).map((p) => p.displayName)).toEqual([TEST_COPY.kimSeojun])
    expect(followMatches(people, TEST_COPY.nobody)).toEqual([])
  })

  it('gives each empty activity list one action', () => {
    expect(emptyCta('applications')).toEqual({
      title: TEST_COPY.emptyApplications,
      action: TEST_COPY.browseJobs,
      href: '/jobs',
    })
    expect(emptyCta('bookmarks')).toEqual({
      title: TEST_COPY.emptyBookmarks,
      action: TEST_COPY.browseJobs,
      href: '/jobs',
    })
    expect(emptyCta('follows')).toEqual({
      title: TEST_COPY.emptyFollowing,
      action: TEST_COPY.browseHub,
      href: '/hub',
    })
    expect(emptyCta('posts')).toEqual({
      title: TEST_COPY.emptyPosts,
      action: TEST_COPY.write,
      href: '/compose',
    })
    expect(emptyCta('saved')).toEqual({
      title: TEST_COPY.emptySaved,
      action: TEST_COPY.browseSocial,
      href: '/social',
    })
  })

  it('shows view counts on my posts and detail, not the feed', () => {
    expect(showViewCount('feed')).toBe(false)
    expect(showViewCount('detail')).toBe(true)
    expect(showViewCount('my-posts')).toBe(true)
    expect(showViewCount('my-all')).toBe(true)
  })

  it('maps an application stage onto the four-step flow', () => {
    expect(stageFlow('APPLIED')).toEqual({ step: 0, headline: TEST_COPY.applied, labels: [TEST_COPY.stageApply, TEST_COPY.stageDocPass, TEST_COPY.stageInterview, TEST_COPY.stageResult] })
    expect(stageFlow('SCREENING').step).toBe(1)
    expect(stageFlow('SCREENING').headline).toBe(TEST_COPY.stageDocPass)
    expect(stageFlow('INTERVIEW')).toMatchObject({ step: 2, headline: TEST_COPY.interviewing })
    expect(stageFlow('OFFER')).toMatchObject({ step: 3, headline: TEST_COPY.passed })
    expect(stageFlow('ACCEPTED').headline).toBe(TEST_COPY.passed)
    expect(stageFlow('REJECTED').headline).toBe(TEST_COPY.failed)
    expect(stageFlow('WITHDRAWN').headline).toBe(TEST_COPY.failed)
    expect(stageFlow('PREPARING').step).toBe(0)
  })

  it('locks the activity, offer, and calendar labels', () => {
    expect(INTERVIEW_PREP).toBe(TEST_COPY.interviewPrep)
    expect(CALENDAR_ADD).toBe(TEST_COPY.calendarAdd)
    expect(OFFER_DECLINE).toBe(TEST_COPY.decline)
    expect(OFFER_FAIL).toBe(TEST_COPY.offerFail)
    expect(OFFER_FAIL_LINE).toBe(TEST_COPY.offerFailLine)
    expect(OFFER_EMPTY_ACTION).toBe(TEST_COPY.offerEmptyAction)
  })

  it('lists five notification rows, the agent group, and the reference row', () => {
    expect(NOTIFICATION_ROWS.map((row) => row.key)).toEqual([
      'notifyDeadline',
      'notifyOffer',
      'notifyComment',
      'notifyAiDone',
      'notifyApplicationStage',
    ])
    expect(NOTIFICATION_ROWS.map((row) => row.label)).toEqual([
      TEST_COPY.deadlineSoon,
      TEST_COPY.offerReceived,
      TEST_COPY.commentsReplies,
      TEST_COPY.botTaskDone,
      TEST_COPY.applicationStatusChanged,
    ])
    expect(RESTORE_PURCHASES_LABEL).toBe(TEST_COPY.restorePurchases)
    expect(AGENT_TITLE).toBe('Bot')
    expect(AGENT_NOTE).toBe(TEST_COPY.agentNote)
    expect(REFERENCE_LABEL).toBe(TEST_COPY.referenceLabel)
    expect(REFERENCE_SUB).toBe(TEST_COPY.referenceSub)
  })

  it('stores light, dark, or system and resolves system from the device', () => {
    expect(THEME_CHOICES).toEqual([
      { key: 'light', label: TEST_COPY.themeLight },
      { key: 'dark', label: TEST_COPY.themeDark },
      { key: 'system', label: TEST_COPY.themeSystem },
    ])
    expect(themeMode('light', 'dark')).toBe('light')
    expect(themeMode('dark', 'light')).toBe('dark')
    expect(themeMode('system', 'dark')).toBe('dark')
    expect(themeMode('system', null)).toBe('light')
  })

  it('offers Korean and English only', () => {
    expect(LANGS.map((l) => l.key)).toEqual(['ko', 'en'])
  })

  it('names the company on the hide row', () => {
    expect(hideCompanyLabel(TEST_COPY.moapay)).toBe(TEST_COPY.hideFromMoapay)
    expect(hideCompanyLabel('')).toBe(TEST_COPY.hideFromCurrentCompany)
  })

  it('says withdrawal does not cancel the store subscription', () => {
    expect(WITHDRAW_BODY).toBe(TEST_COPY.withdrawBody)
  })

  it('keeps a project heading on the preview', () => {
    expect(PREVIEW_HEADINGS).toEqual([TEST_COPY.career, TEST_COPY.projects, TEST_COPY.skillStack])
  })

  it('joins a push document to its posting', () => {
    expect(
      pushCardLines(
        { title: TEST_COPY.hubProfile },
        { company: TEST_COPY.moapay, title: TEST_COPY.backendEngineer, fitScore: 86 },
      ),
    ).toEqual({ title: TEST_COPY.backendEngineer, company: TEST_COPY.moapay, score: '8.6', doc: TEST_COPY.hubProfile })
    expect(pushCardLines({ title: TEST_COPY.hubProfile }, null)).toEqual({
      title: TEST_COPY.hubProfile,
      company: '',
      score: '',
      doc: '',
    })
  })
})

describe('setting rows', () => {
  it('names a setting row by its value, with a short name where the value alone is unclear', () => {
    expect(careerRowLabel('everyone')).toBe(TEST_COPY.careerStatusPublic)
    expect(contactRowLabel('accepted')).toBe(TEST_COPY.contactAcceptedOnly)
    expect(toneRowLabel(TEST_COPY.asIs)).toBe(TEST_COPY.toneAsIs)
    expect(themeRowLabel(TEST_COPY.themeSystem)).toBe(TEST_COPY.systemTheme)
  })
})
