import type {
  Post,
  Profile,
} from '@push/api-client'
import { mock, page, pdfResponse } from './server'
import { ME_FOLLOWS_COPY as COPY } from './constants'
import { sortPosts } from './post-sort'
import { ago, D, H, ME, on, withTotal } from './me-base'
import { following, myProfile } from './me-profile'

const person = (userId: string, displayName: string, headline: string): Profile => ({
  ...myProfile(),
  userId,
  displayName,
  headline,
  intro: '',
  careers: [],
  skills: [],
  resumeSourceId: null,
  following: true,
})
const follows = COPY.follows.map(([id, name, headline]) => person(id, name, headline))
const followers = [
  { ...follows[0]!, following: true },
  { ...person(...COPY.follower), following: false },
  { ...follows[2]!, following: true },
]
mock('GET', 'me/follows', ({ query }) => {
  for (const f of follows) following.add(f.userId)
  return withTotal(follows, query, 18)
})
mock('GET', 'me/followers', ({ query }) => withTotal(followers, query, 12))

const post = (
  id: string,
  category: Post['category'],
  title: string,
  commentCount: number,
  viewCount: number,
  createdAt: string,
  author = ME,
): Post => ({
  id,
  author,
  category,
  title,
  body: '',
  imageUrls: [],
  commentCount,
  viewCount,
  createdAt,
})
const myPosts = [
  post('mp1', 'career', COPY.myPosts.mp1, 18, 412, ago(D + 2 * H)),
  post('mp2', 'dev', COPY.myPosts.mp2, 31, 1204, on(10, 9)),
  post('mp3', 'work', COPY.myPosts.mp3, 24, 388, on(9, 21)),
  post('mp4', 'dev', COPY.myPosts.mp4, 12, 640, on(9, 3)),
  post('mp5', 'career', COPY.myPosts.mp5, 41, 2310, on(8, 27)),
  post('mp6', 'dev', COPY.myPosts.mp6, 9, 530, on(8, 14)),
  post('mp7', 'work', COPY.myPosts.mp7, 15, 702, on(7, 30)),
  post('mp8', 'dev', COPY.myPosts.mp8, 22, 1480, on(7, 11)),
]
const commented = [
  post('cp1', 'dev', COPY.commented.cp1[0], 42, 2310, ago(3 * H), { id: 'u5', displayName: COPY.commented.cp1[1] }),
  post('cp2', 'coffeechat', COPY.commented.cp2[0], 12, 530, on(10, 11), { id: 'u-taeyoon', displayName: COPY.commented.cp2[1] }),
]
const sortedList = (items: Post[], query: URLSearchParams, total?: number) => {
  const { rows, fail } = sortPosts(items, query)
  return fail ?? (total === undefined ? page(rows, query, true) : withTotal(rows, query, total))
}
mock('GET', 'me/posts', ({ query }) => sortedList(myPosts, query))
mock('GET', 'posts/mp[0-9]+', ({ path }) => {
  const p = myPosts.find((x) => x.id === path.split('/').pop())
  return p
    ? { data: { ...p, body: COPY.body } }
    : { status: 404, body: { error: { code: 'NOT_FOUND', message: COPY.postNotFound } } }
})
mock('GET', 'posts/mp[0-9]+/comments', ({ path, query }) =>
  page(
    path.includes('mp1/')
      ? COPY.comments.map(([id, userId, displayName, body, hoursAgo]) => ({ id, author: { id: userId, displayName, avatarUrl: null }, body, parentId: null, createdAt: ago(hoursAgo * H) }))
      : [],
    query,
  ),
)
mock('GET', 'me/commented-posts', ({ query }) => sortedList(commented, query, 9))
mock('GET', 'me/profile/pdf', () => pdfResponse())
