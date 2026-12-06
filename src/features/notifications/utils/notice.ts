import type { CurrentNotice } from '@push/api-client'

export const visibleNotice = (notice: CurrentNotice | null | undefined, dismissed: string | null) =>
  notice && notice.key !== dismissed ? notice : null
