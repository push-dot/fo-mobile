import { PROFILE_COUNT_LABELS } from '../constants'
import type { ProfileCountSource } from '../types'

export const profileCountLabels = (profile: ProfileCountSource) => ({
  following: { count: profile.followingCount ?? 0, label: PROFILE_COUNT_LABELS.following },
  followers: { count: profile.followerCount ?? 0, label: PROFILE_COUNT_LABELS.followers },
  posts: { count: profile.postCount ?? 0, label: PROFILE_COUNT_LABELS.posts },
})
