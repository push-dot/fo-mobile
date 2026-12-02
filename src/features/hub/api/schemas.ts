import type { JobCategory, ProfileFilters } from '@push/api-client'
import type { SheetFilters } from '../types'

export const profileQuery = (category: JobCategory[], f: SheetFilters): ProfileFilters => ({
  category,
  explore: f.explore ?? undefined,
  tenure: f.tenure,
  status: f.status,
})
