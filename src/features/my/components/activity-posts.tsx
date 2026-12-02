import { router } from 'expo-router'
import { ROUTES } from '@/shared/navigation/routes'
import { usePostsList } from '../api/hooks'
import { ACTIVITY_COPY, POST_PREVIEW, MY_POSTS_BOX } from '../constants'
import { commentedSee, emptyCta, postsSeeAll } from '../utils'
import ActivityPostRow from './activity-post-row'
import Empty from './empty'
import ListSkeleton from './list-skeleton'
import SectionHead from './section-head'
import SeeAllRow from './see-all-row'

const ActivityPosts = () => {
  const mine = usePostsList('mine', 'latest')
  const commented = usePostsList('commented', 'latest')
  const posts = mine.data?.data ?? []
  const postCount = mine.data?.page.total ?? posts.length
  const commentCount = commented.data?.page.total ?? commented.data?.data.length ?? 0
  const cta = emptyCta('posts')
  return (
    <>
      {mine.isLoading ? <ListSkeleton /> : null}
      {posts.length === 0 && !mine.isLoading ? (
        <Empty text={cta.title} action={cta.action} onAction={() => router.push(cta.href)} />
      ) : (
        <SectionHead
          title={ACTIVITY_COPY.mine}
          link={postsSeeAll(postCount)}
          onLink={() => router.push({ pathname: ROUTES.myPosts, params: { box: MY_POSTS_BOX.mine } })}
        />
      )}
      {posts.slice(0, POST_PREVIEW).map((p) => (
        <ActivityPostRow key={p.id} p={p} />
      ))}
      {posts.length || commentCount ? (
        <SeeAllRow label={commentedSee(commentCount)} onPress={() => router.push({ pathname: ROUTES.myPosts, params: { box: MY_POSTS_BOX.commented } })} />
      ) : null}
    </>
  )
}

export default ActivityPosts
