import type { Profile } from '@push/api-client'
import { profilePath } from '@/shared/navigation/routes'
import { JOINER } from '../constants'

export const profileShareMessage = (webBaseUrl: string, id: string, profile?: Profile | null) =>
  `${profile ? `${profile.displayName}${JOINER}${profile.headline}\n` : ''}${webBaseUrl}${profilePath(id)}`
