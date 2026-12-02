import { router } from 'expo-router'
import { LegendList } from '@legendapp/list/react-native'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Icon, Text } from '@/shared/components'
import { useHomePostings } from '../api/hooks'
import { SECTION_CARD_ESTIMATE, SECTION_ERROR_LINES, SECTION_RETRY_LABEL, SECTION_SEE_ALL_LABEL, SECTION_LAYOUT } from '../constants'
import { homeSectionPath, seeAllA11y } from '../utils'
import SectionCard from './section-card'
import SectionSkeleton from './section-skeleton'
import type { SectionProps } from '../types'

const Section = ({ kind, title, skeleton, onBookmark }: SectionProps) => {
  const q = useHomePostings(kind)
  const items = q.data?.data ?? []
  if (q.isSuccess && !items.length) return null
  if (q.isPending) return skeleton ? <SectionSkeleton /> : null
  return (
    <View>
      <View style={styles.head}>
        <Text v="h2" accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={seeAllA11y(title, SECTION_SEE_ALL_LABEL)}
          onPress={() => router.push(homeSectionPath(kind))}
          hitSlop={SECTION_LAYOUT.pressableHitSlop}
          style={styles.seeAll}
        >
          <Text v="c1" weight="600" color="t3">
            {SECTION_SEE_ALL_LABEL}
          </Text>
          <Icon name="chev" size={SECTION_LAYOUT.chevIconSize} color="t3" />
        </Pressable>
      </View>
      {q.isError ? (
        <View style={styles.error}>
          <View>
            {SECTION_ERROR_LINES.map((line) => (
              <Text key={line} v="b2" color="t3" style={styles.errorLine}>
                {line}
              </Text>
            ))}
          </View>
          <Button label={SECTION_RETRY_LABEL} variant="secondary" size="pill" onPress={() => q.refetch()} />
        </View>
      ) : (
        <LegendList
          horizontal
          recycleItems
          estimatedItemSize={SECTION_CARD_ESTIMATE}
          data={items}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <SectionCard posting={item} onBookmark={onBookmark} />}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  head: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[5],
    paddingTop: theme.spacing[6],
    paddingBottom: theme.spacing[3],
  },
  title: { flex: 1 },
  seeAll: { flexDirection: 'row', alignItems: 'center' },
  error: {
    marginHorizontal: theme.spacing[5],
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.bg2,
    alignItems: 'center',
    padding: theme.spacing[6],
    gap: theme.spacing[3],
  },
  errorLine: { textAlign: 'center' },
  list: { gap: SECTION_LAYOUT.listGap, paddingHorizontal: theme.spacing[5] },
}))

export default Section
