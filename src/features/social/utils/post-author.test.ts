import { describe, expect, it } from 'vitest'
import { authorInitial, postAuthor, profileAuthor } from './post-author'

describe('postAuthor', () => {
  it('shows a person by name', () => {
    expect(postAuthor({ id: 'u', displayName: '이수빈', avatarUrl: 'a.png', employer: false, companyName: null })).toEqual({
      name: '이수빈',
      avatarUrl: 'a.png',
      company: false,
      verifiedCompany: null,
    })
  })

  it('carries a person\'s verified company badge', () => {
    expect(
      postAuthor({ id: 'u', displayName: '이수빈', employer: false, companyName: null, verifiedCompany: { name: '모아페이' } })
        .verifiedCompany,
    ).toBe('모아페이')
  })

  it('shows a company member as the company with its logo', () => {
    expect(
      postAuthor({
        id: 'u',
        displayName: '김담당',
        avatarUrl: 'a.png',
        logoUrl: 'logo.png',
        employer: true,
        companyName: '누리클라우드',
        verifiedCompany: { name: '누리클라우드' },
      }),
    ).toEqual({ name: '누리클라우드', avatarUrl: 'logo.png', company: true, verifiedCompany: null })
  })

  it('falls back to the initial when a company has no logo', () => {
    expect(postAuthor({ id: 'u', displayName: '김담당', avatarUrl: 'a.png', logoUrl: null, employer: true, companyName: '누리클라우드' }).avatarUrl).toBeNull()
  })

  it('falls back to the person when an employer has no company yet', () => {
    expect(postAuthor({ id: 'u', displayName: '김담당', employer: true, companyName: null }).company).toBe(false)
  })
})

describe('profileAuthor', () => {
  it('carries the verified company', () => {
    expect(profileAuthor({ displayName: '김서준', avatarUrl: null, verifiedCompany: { name: '모아페이' } }).verifiedCompany).toBe('모아페이')
    expect(profileAuthor({ displayName: '김서준', avatarUrl: null }).verifiedCompany).toBeNull()
  })
})

describe('authorInitial', () => {
  it('uses the given name for people and the first letter for companies', () => {
    expect(authorInitial({ name: '정해린', company: false })).toBe('해린')
    expect(authorInitial({ name: '모아페이', company: true })).toBe('모')
  })
})
