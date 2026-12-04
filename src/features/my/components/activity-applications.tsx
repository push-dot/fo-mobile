import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { monthDay } from '@push/shared'
import { Badge, Text } from '@/shared/components'
import { useAppliedApplications } from '../api/hooks'
import { ACTIVITY_COPY } from '../constants'
import { applicationBadge, applicationPath, appliedOnly, emptyCta } from '../utils'
import Empty from './empty'
import ListSkeleton from './list-skeleton'
import ListTitle from './list-title'
import Logo from './logo'
import Row from './row'
import { LOCALE } from '@/shared/i18n'

const ActivityApplications = () => {
  const { data, isLoading } = useAppliedApplications()
  if (isLoading) return <ListSkeleton />
  const list = appliedOnly(data?.data ?? [])
  const cta = emptyCta('applications')
  return (
    <>
      {list.length === 0 ? (
        <Empty text={cta.title} action={cta.action} onAction={() => router.push(cta.href)} />
      ) : (
        <ListTitle title={ACTIVITY_COPY.applied} count={data?.page.total ?? list.length} />
      )}
      {list.map((a) => {
        const badge = applicationBadge(a.stage)
        return (
          <Row key={a.id} label={`${a.company} ${a.title} ${badge.label}`} onPress={() => router.push(applicationPath(a.id))}>
            <Logo name={a.company} />
            <View style={styles.body}>
              <Text v="b1" weight="700" numberOfLines={1}>
                {a.title}
              </Text>
              <Text v="c1" color="t3" numberOfLines={1}>
                {a.company} · {monthDay(a.appliedAt ?? a.createdAt, LOCALE)}
              </Text>
            </View>
            <Badge label={badge.label} solid={badge.solid} />
          </Row>
        )
      })}
    </>
  )
}

const styles = StyleSheet.create(() => ({
  body: { flex: 1, minWidth: 0 },
}))

export default ActivityApplications
