import type { MockSortable } from './types'

export const sortPosts = <T extends MockSortable>(items: T[], query: URLSearchParams) => {
  const sort = query.get('sort') ?? 'latest'
  if (!['latest', 'views', 'comments'].includes(sort)) {
    return { fail: { status: 422, body: { error: { code: 'VALIDATION_ERROR', message: 'unsupported sort', details: { field: 'sort' } } } } }
  }
  const by = sort === 'views' ? 'viewCount' : sort === 'comments' ? 'commentCount' : null
  return { rows: by ? [...items].sort((a, b) => b[by] - a[by]) : items }
}
