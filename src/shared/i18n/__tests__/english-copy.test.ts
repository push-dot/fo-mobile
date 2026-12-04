import { describe, expect, it, vi } from 'vitest'
import { EN_SENTENCES, PLATFORM_THEME, REGIONS, SAMPLE_DATE, SAMPLE_NOW } from './constants'

vi.mock('react-native', async () => (await import('@/shared/components/__tests__/native-stubs')).stubs.reactNative)
vi.mock('@/theme', () => ({ platformTheme: PLATFORM_THEME }))

const english = async () => {
  vi.resetModules()
  vi.doMock('expo-secure-store', () => ({ getItem: () => 'en', setItem: vi.fn() }))
  const d = SAMPLE_DATE
  const now = SAMPLE_NOW
  const [bots, schedules, homeRows, createForm, botCopy, chatCopy, queueBusy, headerMenu, statusLine, headerState, quickStart, quickForm, memories, chat, materialView, materialRow, my, contact, jobFilters, jobs, hub, hubFilters, marketing, notifications, auth, search, social, postInfo, date] = await Promise.all([
    import('@/features/bots/utils/profile-rows'),
    import('@/features/bots/utils/schedules'),
    import('@/features/bots/utils/home-rows'),
    import('@/features/bots/utils/create-form'),
    import('@/features/chat/utils/bot-copy'),
    import('@/features/chat/utils/copy'),
    import('@/features/chat/utils/queue-busy'),
    import('@/features/chat/utils/header-menu'),
    import('@/features/chat/utils/status-line'),
    import('@/features/chat/utils/header-state'),
    import('@/features/chat/utils/quick-start-start'),
    import('@/features/chat/utils/quick-start-form'),
    import('@/features/chat/utils/memories'),
    import('@/features/chat/constants'),
    import('@/features/materials/utils/material-view'),
    import('@/features/materials/utils/material-row'),
    Promise.all([
      import('@/features/my/utils/blocked'),
      import('@/features/my/utils/labels'),
      import('@/features/my/utils/see-all'),
      import('@/features/my/utils/offer-copy'),
      import('@/features/my/utils/settings-labels'),
      import('@/features/my/utils/day-title'),
    ]).then((mods) => Object.assign({}, ...mods) as typeof mods[0] & typeof mods[1] & typeof mods[2] & typeof mods[3] & typeof mods[4] & typeof mods[5]),
    import('@/features/jobs/utils/contact'),
    import('@/features/jobs/utils/filters'),
    import('@/features/jobs/constants'),
    import('@/features/hub/constants'),
    import('@/features/hub/utils/filters'),
    import('@/features/consent/utils/marketing'),
    import('@/features/notifications/utils/format'),
    import('@/features/auth/utils/auth-flow'),
    import('@/features/search/constants'),
    import('@/features/social/constants'),
    import('@/features/social/utils/post-info'),
    import('@/shared/utils/date'),
  ])
  const quick = (key: string, input: Record<string, unknown>) => quickStart.startQuickStart({ key }, { picked: [], doc: '', url: '', chips: [], option: false, task: '', custom: '', ...input } as never)?.message
  const limit = createForm.limitCopy({ max: 3, plan: 'FREE', table: { FREE: 3, PRO: 10, ULTRA: null } } as never)
  return {
    botDeadline: bots.deadlineValue(d),
    botDelete: bots.deleteTitle('Toss'),
    botAllowed: bots.allowedLine(d, 'other'),
    botColor: bots.colorA11y(2),
    botCompanies: bots.companiesTitle(3),
    scheduleWeekly: schedules.scheduleTiming({ cadence: 'WEEKLY', hour: 21, weekday: 1 }),
    scheduleDaily: schedules.scheduleTiming({ cadence: 'DAILY', hour: 9, weekday: null }),
    scheduleCount: schedules.schedulesValue(4),
    account: homeRows.accountLabel('Kim', 'PRO'),
    searchChats: homeRows.searchSections(0, 5).messages,
    limitTitle: limit.title,
    limitBody: limit.body,
    postingMeta: createForm.postingMeta({ deadline: d, careerMin: 3, careerMax: 5, location: 'Seoul' }, { location: true }),
    askPlaceholder: botCopy.askPlaceholder('Toss'),
    companyGreeting: botCopy.onboardingGreeting('company', 'Toss', 'Backend Engineer'),
    threadGreeting: botCopy.threadGreeting('Toss', 'Backend Engineer'),
    chipPlaceholder: botCopy.composerPlaceholder('Toss', 'document'),
    usageLine: chatCopy.usageLineText(42),
    tenure: chatCopy.tenureText(4),
    refill: chatCopy.refillText('Mar 4'),
    mentionEmpty: chatCopy.mentionEmptyText('abc'),
    newMessages: chatCopy.newMessagesText(2),
    apply: chatCopy.applyText('Toss'),
    botProfile: chatCopy.profileLabel('Toss'),
    queueBusy: queueBusy.queueBusyText(30),
    billingLocked: queueBusy.billingLockedText(30),
    deleteBot: headerMenu.deleteBotConfirm('Toss').title,
    elapsed: statusLine.formatElapsed(75),
    creditRefill: headerState.creditBanner({ plan: 'PRO', refillAt: d, paymentsEnabled: true } as never)?.lines[1],
    quickLink: quick('link', { url: 'https://toss.im/job', doc: 'Resume' }),
    quickMatch: quick('match', { chips: ['Seoul', 'Kafka'], option: true }),
    quickGap: quick('gap', { picked: [{ id: '1', over: 'Toss', title: 'Backend Engineer' }] }),
    quickBoost: quick('boost', { picked: [{ id: '1', over: 'Toss', title: 'Backend Engineer' }], doc: 'Resume' }),
    quickHub: quick('hub', { picked: [{ id: '1', title: 'About' }] }),
    quickReply: quick('reply', { picked: [{ id: '1', title: 'Kim', body: 'Coffee?' }] }),
    quickCoffee: quick('coffee', { picked: [{ id: '1', title: 'Kim' }] }),
    quickPost: quick('post', { custom: 'Career change' }),
    statusAction: quickForm.actionLabelOf(chat.QUICK_STARTS.find((qs) => qs.key === 'status')!, 0, 2),
    weekCount: quickForm.weekCountText(3),
    memoryCount: memories.memoryCount([1, 2]),
    addMaterials: chat.MATERIAL_PICKER_COPY.addCount(2),
    tone: chat.TONE_COPY.label('Friendly'),
    materialsEmpty: materialView.searchEmptyTitle('abc'),
    materialDeadline: materialRow.deadlineLabel(new Date(2026, 2, 8), now),
    blockedRow: my.blockedRowLabel(3),
    offers: my.offersLabel(3, ''),
    dayCell: my.dayCellLabel('Mar 4', 2),
    followSeeAll: my.followSeeAll(12),
    declineBody: my.offerDeclineBody('Kim'),
    replyPlaceholder: my.offerReplyPlaceholder('Kim'),
    hideFrom: my.hideCompanyLabel('Toss'),
    toneRow: my.toneRowLabel('Friendly'),
    dayTitle: my.dayTitle(d, now),
    mailSent: contact.contactMailSent('a@b.c'),
    cooldown: contact.contactCooldown(30),
    moved: contact.movedToast({ documents: 2, files: 1 }),
    regionChip: jobFilters.chipText('location', { category: [], skills: [], careerYears: [], location: REGIONS, employmentType: [] }),
    showPostings: jobs.SHOW_POSTINGS_COUNT('1,234'),
    postingsCount: jobs.POSTINGS_COUNT('1'),
    showProfiles: hub.SHOW_PROFILES_COUNT(12),
    hubCareer: hubFilters.careerLine({ jobCategory: 'dev', tenureYears: 4 }),
    marketing: marketing.marketingResult(true, d.toISOString(), now),
    bell: notifications.notificationsBellLabel(3),
    countdown: auth.countdownLabel(90),
    rank: search.RANK_LABEL(1, 'React'),
    comments: social.COMMENT_COUNT(1),
    views: postInfo.authorLine({ category: null, createdAt: now.toISOString(), viewCount: 12 } as never, true, now),
    otherYear: date.calendarDate(new Date(2025, 1, 2), now),
  }
}

describe('English copy', () => {
  it('reads every composed sentence as natural English', async () => {
    expect(await english()).toEqual(EN_SENTENCES)
  })
})
