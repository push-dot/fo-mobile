import { describe, expect, it } from 'vitest'
import { dayBreaks, eventWhen, fitTen, hubProfile, nextEventFor, personLine, stageSteps } from './index'
import { TEST_COPY } from '../__tests__/constants'

const doc = (...nodes: unknown[]) => ({ type: 'doc', content: nodes })
const h = (text: string) => ({ type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text }] })
const p = (text: string) => ({ type: 'paragraph', content: [{ type: 'text', text }] })
const list = (...items: string[]) => ({
  type: 'bulletList',
  content: items.map((text) => ({ type: 'listItem', content: [p(text)] })),
})

describe('my detail rules', () => {
  it('shows the 0–100 application fit score out of 10', () => {
    expect(fitTen(69)).toBe('6.9')
    expect(fitTen(80)).toBe('8.0')
    expect(fitTen(null)).toBe('')
    expect(fitTen(undefined)).toBe('')
  })

  it('reads a Push profile into profile sections the way push-be does', () => {
    const profile = hubProfile(
      doc(
        h(TEST_COPY.headline),
        p(TEST_COPY.headlineText),
        h(TEST_COPY.intro),
        p(TEST_COPY.introText),
        h(TEST_COPY.career),
        list(
          TEST_COPY.moapayCareerLine,
          TEST_COPY.harulabsCareerLine,
        ),
        h(TEST_COPY.skillStack),
        p('Kotlin, Spring Boot · Kafka'),
        h(TEST_COPY.projects),
        p(TEST_COPY.settlementBatch),
      ),
    )
    expect(profile).toEqual({
      headline: TEST_COPY.headlineText,
      intro: TEST_COPY.introText,
      careers: [
        { company: TEST_COPY.moapay, role: TEST_COPY.backendEngineer, startedOn: '2022-03-01', endedOn: null, description: TEST_COPY.paymentApiRedesign },
        { company: TEST_COPY.harulabs, role: TEST_COPY.serverDeveloper, startedOn: '2021-01-01', endedOn: '2022-02-28', description: '' },
      ],
      skills: ['Kotlin', 'Spring Boot', 'Kafka'],
    })
  })

  it('treats a Push profile without headings as an intro', () => {
    expect(hubProfile(doc(p(TEST_COPY.firstLine), p(TEST_COPY.secondLineBullet)))).toEqual({
      headline: '',
      intro: TEST_COPY.firstSecondLines,
      careers: [],
      skills: [],
    })
    expect(hubProfile(undefined)).toEqual({ headline: '', intro: '', careers: [], skills: [] })
  })

  it('puts a day line before the first message of each day', () => {
    const at = (d: number, hh: number) => new Date(2026, 9, d, hh).toISOString()
    expect(
      dayBreaks([{ createdAt: at(20, 1) }, { createdAt: at(20, 9) }, { createdAt: at(21, 10) }]).map((m) => m.day),
    ).toEqual([TEST_COPY.oct20, null, TEST_COPY.oct21])
  })

  it('marks the application stages up to the current one with the applied date', () => {
    expect(stageSteps('INTERVIEW', new Date(2026, 9, 14, 10).toISOString())).toEqual([
      { label: TEST_COPY.stageApply, date: '10.14', state: 'done' },
      { label: TEST_COPY.stageDocPass, date: null, state: 'done' },
      { label: TEST_COPY.stageInterview, date: null, state: 'now' },
      { label: TEST_COPY.stageResult, date: null, state: 'todo' },
    ])
    expect(stageSteps('APPLIED', null).map((s) => s.state)).toEqual(['now', 'todo', 'todo', 'todo'])
  })

  it('dates each reached stage from when the server says it began', () => {
    const at = (m: number, d: number) => new Date(2026, m - 1, d, 10).toISOString()
    const entered = { APPLIED: at(10, 14), SCREENING: at(10, 17), INTERVIEW: at(10, 21) }
    expect(stageSteps('INTERVIEW', at(10, 14), entered).map((s) => s.date)).toEqual(['10.14', '10.17', '10.21', null])
    expect(stageSteps('SCREENING', at(10, 14), entered).map((s) => s.date)).toEqual(['10.14', '10.17', null, null])
    expect(stageSteps('REJECTED', at(10, 14), { ...entered, REJECTED: at(11, 2) }).map((s) => s.date)).toEqual(['10.14', '10.17', '10.21', '11.02'])
  })

  it('names when the next event starts', () => {
    const now = new Date(2026, 9, 20, 9)
    expect(eventWhen(new Date(2026, 9, 21, 15).toISOString(), now)).toBe(TEST_COPY.tomorrow3pm)
    expect(eventWhen(new Date(2026, 9, 20, 11, 30).toISOString(), now)).toBe(TEST_COPY.today1130am)
    expect(eventWhen(new Date(2026, 9, 23, 14).toISOString(), now)).toBe(TEST_COPY.oct23At2pm)
  })

  it('names an offer person by company and headline', () => {
    expect(personLine({ companyName: TEST_COPY.moapay, headline: TEST_COPY.recruiterTitle })).toBe(TEST_COPY.moapayRecruiter)
    expect(personLine({ companyName: null, headline: '' })).toBe('')
    expect(personLine({})).toBe('')
  })

  it('picks the earliest event of the application', () => {
    const ev = (id: string, applicationId: string | null, startsAt: string) => ({ id, applicationId, startsAt })
    expect(
      nextEventFor([ev('x', 'a2', '2026-10-20'), ev('late', 'a1', '2026-10-25'), ev('soon', 'a1', '2026-10-21')], 'a1')?.id,
    ).toBe('soon')
    expect(nextEventFor([ev('x', null, '2026-10-20')], 'a1')).toBeNull()
  })
})
