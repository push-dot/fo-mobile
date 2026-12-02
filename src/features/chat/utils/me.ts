import type { Profile } from '@push/api-client'
import { GIVEN_NAME_LENGTH, ME_FALLBACK_NAME } from '../constants'

export const meView = (profile: Profile | undefined, sessionName: string | undefined) => {
  const name = profile?.displayName ?? sessionName ?? ME_FALLBACK_NAME
  return { name, given: name.length > GIVEN_NAME_LENGTH ? name.slice(-GIVEN_NAME_LENGTH) : name, avatarUrl: profile?.avatarUrl ?? null, profile }
}
