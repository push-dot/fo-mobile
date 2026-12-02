import type { SearchCounts, SearchCountsResponse } from '../types'

const countOf = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) ? value : undefined)

export const toSearchCounts = ({ data }: SearchCountsResponse): SearchCounts => ({
  postings: countOf(data.postings),
  people: countOf(data.people),
  posts: countOf(data.posts),
})
