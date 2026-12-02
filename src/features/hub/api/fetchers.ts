import type { JobCategory, ProfileFilters } from '@push/api-client'
import { api } from '@/shared/infrastructure'
import type { SheetFilters } from '../types'
import { profileQuery } from './schemas'

export const fetchProfileList = (category: JobCategory[], sheet: SheetFilters, cursor: string | undefined) =>
  api.profiles.list({ ...profileQuery(category, sheet), cursor })

export const fetchProfileCount = (query: ProfileFilters) => api.profiles.list({ ...query, limit: 1 })

export const sendProfileOffer = (userId: string, message: string) => api.profiles.offer(userId, { message })

export const fetchProfile = (id: string) => api.profiles.get(id)

export const followProfile = (id: string) => api.profiles.follow(id)

export const unfollowProfile = (id: string) => api.profiles.unfollow(id)
