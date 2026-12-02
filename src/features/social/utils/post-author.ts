import type { Profile, SocialAuthor } from '@push/api-client'
import { givenName } from '@/shared/utils'
import type { SocialAuthorView } from '../types'

export const postAuthor = (author: SocialAuthor): SocialAuthorView =>
  author.employer && author.companyName
    ? { name: author.companyName, avatarUrl: author.logoUrl ?? null, company: true, verifiedCompany: null }
    : {
        name: author.displayName,
        avatarUrl: author.avatarUrl ?? null,
        company: false,
        verifiedCompany: author.verifiedCompany?.name ?? null,
      }

export const profileAuthor = (p: Pick<Profile, 'displayName' | 'avatarUrl' | 'verifiedCompany'>): SocialAuthorView => ({
  name: p.displayName,
  avatarUrl: p.avatarUrl,
  company: false,
  verifiedCompany: p.verifiedCompany?.name ?? null,
})

export const authorInitial = (author: Pick<SocialAuthorView, 'name' | 'company'>) =>
  author.company ? (Array.from(author.name)[0] ?? '') : givenName(author.name)
