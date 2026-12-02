import type { Comment, Post, PostCategory, UserRef } from '@push/api-client'
import { MOCK_ME_NAME, SOCIAL_COPY } from './constants'
import { MOCK_USER_ID, mock, page } from './server'
import { sortPosts } from './post-sort'
import type { MockCommentBody, MockPostBody } from './types'

const H = 3600_000
const at = (hoursAgo: number) => new Date(Date.now() - hoursAgo * H).toISOString()
const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/600`

const user = (id: string, displayName: string): UserRef => ({ id, displayName, avatarUrl: null })
const ME = user(MOCK_USER_ID, MOCK_ME_NAME)
const subin = user('u-subin', SOCIAL_COPY.names.subin)
const haerin = user('u-haerin', SOCIAL_COPY.names.haerin)
const minho = user('u-minho', SOCIAL_COPY.names.minho)
const doyun = user('u-doyun', SOCIAL_COPY.names.doyun)
const yuna = user('u-yuna', SOCIAL_COPY.names.yuna)

const seed: Omit<Post, 'id' | 'createdAt'>[] = [
  { author: subin, category: 'career', title: SOCIAL_COPY.seed[0][0], body: SOCIAL_COPY.seed[0][1], imageUrls: [], commentCount: 24, viewCount: 412 },
  { author: haerin, category: 'daily', title: SOCIAL_COPY.seed[1][0], body: SOCIAL_COPY.seed[1][1], imageUrls: [img('lunch1'), img('lunch2'), img('lunch3')], commentCount: 12, viewCount: 237 },
  { author: minho, category: 'dev', title: SOCIAL_COPY.seed[2][0], body: SOCIAL_COPY.seed[2][1], imageUrls: [img('swift1'), img('swift2')], commentCount: 31, viewCount: 980 },
  { author: doyun, category: 'coffeechat', title: SOCIAL_COPY.seed[3][0], body: SOCIAL_COPY.seed[3][1], imageUrls: [img('coffee')], commentCount: 8, viewCount: 155 },
  { author: yuna, category: 'work', title: SOCIAL_COPY.seed[4][0], body: SOCIAL_COPY.seed[4][1], imageUrls: [img('home1'), img('home2'), img('home3'), img('home4')], commentCount: 19, viewCount: 610 },
  { author: subin, category: 'marketing', title: SOCIAL_COPY.seed[5][0], body: SOCIAL_COPY.seed[5][1], imageUrls: [], commentCount: 5, viewCount: 88 },
]

const posts: Post[] = Array.from({ length: 28 }, (_, i) => ({
  ...seed[i % seed.length]!,
  id: `post-${i + 1}`,
  createdAt: at(i === 0 ? 2 : i === 1 ? 4 : i === 2 ? 26 : i * 9),
}))

const comments: Record<string, Comment[]> = {
  'post-2': [
    { id: 'c-1', author: doyun, body: SOCIAL_COPY.comments['c-1'], parentId: null, createdAt: at(3) },
    { id: 'c-2', author: yuna, body: SOCIAL_COPY.comments['c-2'], parentId: null, createdAt: at(2) },
  ],
}

const uploads = new Map<string, string>()

const notFound = { status: 404, body: { error: { code: 'NOT_FOUND', message: SOCIAL_COPY.notFound } } }

const state = { seq: 0, feedEmpty: false }
export const emptyFeed = () => {
  state.feedEmpty = true
}

const savedIds = ['post-3', 'post-5']
const withSaved = (p: Post): Post => ({ ...p, saved: savedIds.includes(p.id) })

mock('GET', 'posts', ({ query }) => {
  const category = query.get('category') as PostCategory | null
  if (state.feedEmpty) return page([], query)
  const rows = category ? posts.filter((p) => p.category === category) : posts
  return page(rows.map(withSaved), query)
})

mock('GET', 'posts/:id', ({ params }) => {
  const p = posts.find((x) => x.id === params.id)
  if (!p) return notFound
  p.viewCount += 1
  return { data: withSaved(p) }
})

mock('POST', 'posts', ({ body }) => {
  const b = body as MockPostBody
  const p: Post = {
    id: `post-new-${++state.seq}`,
    author: ME,
    category: b.category,
    title: b.title,
    body: b.body,
    imageUrls: b.imageKeys.map((k) => uploads.get(k) ?? img(k)),
    commentCount: 0,
    viewCount: 0,
    saved: false,
    createdAt: new Date().toISOString(),
  }
  posts.unshift(p)
  return { status: 201, body: { data: p } }
})

mock('GET', 'me/saved-posts', ({ query }) => {
  const { rows, fail } = sortPosts(savedIds.map((id) => posts.find((p) => p.id === id)!).filter(Boolean).map(withSaved), query)
  return fail ?? page(rows, query, true)
})
mock('POST', 'posts/:id/save', ({ params }) => {
  if (!posts.some((p) => p.id === params.id)) return notFound
  if (!savedIds.includes(params.id!)) savedIds.unshift(params.id!)
  return { status: 204, body: null }
})
mock('DELETE', 'posts/:id/save', ({ params }) => {
  const at = savedIds.indexOf(params.id!)
  if (at >= 0) savedIds.splice(at, 1)
  return { status: 204, body: null }
})

mock('GET', 'posts/:id/comments', ({ params, query }) => page(comments[params.id!] ?? [], query))

mock('POST', 'posts/:id/comments', ({ params, body }) => {
  const p = posts.find((x) => x.id === params.id)
  if (!p) return notFound
  const b = body as MockCommentBody
  const c: Comment = { id: `c-new-${++state.seq}`, author: ME, body: b.body, parentId: b.parentId ?? null, createdAt: new Date().toISOString() }
  ;(comments[p.id] ??= []).push(c)
  p.commentCount += 1
  return { status: 201, body: { data: c } }
})

mock('POST', 'uploads/images', () => {
  const key = `img-${++state.seq}`
  uploads.set(key, img(key))
  return { status: 201, body: { data: { key, url: img(key) } } }
})
