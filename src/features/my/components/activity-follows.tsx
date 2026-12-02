import { router } from 'expo-router'
import { useMyFollowers, useMyFollows } from '../api/hooks'
import { ACTIVITY_COPY, FOLLOW_PREVIEW, MY_ROUTES, PROFILE_COUNT_BOX } from '../constants'
import { emptyCta, followSeeAll, followerSee } from '../utils'
import Empty from './empty'
import ListSkeleton from './list-skeleton'
import PersonRow from './person-row'
import SectionHead from './section-head'
import SeeAllRow from './see-all-row'

const ActivityFollows = () => {
  const following = useMyFollows()
  const followers = useMyFollowers()
  const people = following.data?.data ?? []
  const followingCount = following.data?.page.total ?? people.length
  const followerCount = followers.data?.page.total ?? followers.data?.data.length ?? 0
  const cta = emptyCta('follows')
  return (
    <>
      {following.isLoading ? <ListSkeleton /> : null}
      {people.length === 0 && !following.isLoading ? (
        <Empty text={cta.title} action={cta.action} onAction={() => router.push(cta.href)} />
      ) : (
        <SectionHead
          title={ACTIVITY_COPY.following}
          link={followSeeAll(followingCount)}
          onLink={() => router.push({ pathname: MY_ROUTES.follows, params: { box: PROFILE_COUNT_BOX.following } })}
        />
      )}
      {people.slice(0, FOLLOW_PREVIEW).map((p) => (
        <PersonRow key={p.userId} p={p} known />
      ))}
      {people.length || followerCount ? (
        <SeeAllRow
          divided
          label={followerSee(followerCount)}
          onPress={() => router.push({ pathname: MY_ROUTES.follows, params: { box: PROFILE_COUNT_BOX.followers } })}
        />
      ) : null}
    </>
  )
}

export default ActivityFollows
