import { searchHangul } from '@push/shared'
import { SKILL_SUGGESTION_LIMIT } from '../constants'

export const skillSuggestions = (catalog: readonly string[], query: string) =>
  searchHangul([...catalog], query, (s) => [s])
    .sort((a, b) => (a.match?.rank ?? 0) - (b.match?.rank ?? 0) || a.item.length - b.item.length)
    .slice(0, SKILL_SUGGESTION_LIMIT)
