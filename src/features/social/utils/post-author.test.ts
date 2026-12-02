import { describe, expect, it } from 'vitest'
import { authorInitial, postAuthor, profileAuthor } from './post-author'
import { TEST_COPY } from '../__tests__/constants'

describe('postAuthor', () => {
  it('shows a person by name', () => {
    expect(postAuthor({ id: 'u', displayName: TEST_COPY.leeSubin, avatarUrl: 'a.png', employer: false, companyName: null })).toEqual({
      name: TEST_COPY.leeSubin,
      avatarUrl: 'a.png',
      company: false,
      verifiedCompany: null,
    })
  })

  it('carries a person\'s verified company badge', () => {
    expect(
      postAuthor({ id: 'u', displayName: TEST_COPY.leeSubin, employer: false, companyName: null, verifiedCompany: { name: TEST_COPY.moapay } })
        .verifiedCompany,
    ).toBe(TEST_COPY.moapay)
  })

  it('shows a company member as the company with its logo', () => {
    expect(
      postAuthor({
        id: 'u',
        displayName: TEST_COPY.kimManager,
        avatarUrl: 'a.png',
        logoUrl: 'logo.png',
        employer: true,
        companyName: TEST_COPY.nuriCloud,
        verifiedCompany: { name: TEST_COPY.nuriCloud },
      }),
    ).toEqual({ name: TEST_COPY.nuriCloud, avatarUrl: 'logo.png', company: true, verifiedCompany: null })
  })

  it('falls back to the initial when a company has no logo', () => {
    expect(postAuthor({ id: 'u', displayName: TEST_COPY.kimManager, avatarUrl: 'a.png', logoUrl: null, employer: true, companyName: TEST_COPY.nuriCloud }).avatarUrl).toBeNull()
  })

  it('falls back to the person when an employer has no company yet', () => {
    expect(postAuthor({ id: 'u', displayName: TEST_COPY.kimManager, employer: true, companyName: null }).company).toBe(false)
  })
})

describe('profileAuthor', () => {
  it('carries the verified company', () => {
    expect(profileAuthor({ displayName: TEST_COPY.kimSeojun, avatarUrl: null, verifiedCompany: { name: TEST_COPY.moapay } }).verifiedCompany).toBe(TEST_COPY.moapay)
    expect(profileAuthor({ displayName: TEST_COPY.kimSeojun, avatarUrl: null }).verifiedCompany).toBeNull()
  })
})

describe('authorInitial', () => {
  it('uses the given name for people and the first letter for companies', () => {
    expect(authorInitial({ name: TEST_COPY.jeongHaerin, company: false })).toBe(TEST_COPY.haerin)
    expect(authorInitial({ name: TEST_COPY.moapay, company: true })).toBe(TEST_COPY.moInitial)
  })
})
