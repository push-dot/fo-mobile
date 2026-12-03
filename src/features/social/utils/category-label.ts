import type { Post } from '@push/api-client'
import { POST_CATEGORIES } from '@/shared/i18n'

export const categoryLabel = (key: Post['category']) => POST_CATEGORIES.find((c) => c.key === key)?.label ?? ''
