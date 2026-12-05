import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { brandColor, careerLabel } from '@push/shared'
import { useToggleBookmark } from '@/features/jobs'
import { Highlight, Icon, Text } from '@/shared/components'
import { onAccent } from '@/theme'
import { postingPath } from '@/shared/navigation/routes'
import { BOOKMARK_LABEL, POSTING_LOGO, UNBOOKMARK_LABEL, POSTING_ROW_LAYOUT } from '../constants'
import type { PostingRowProps } from '../types'
import { LOCALE } from '@/shared/i18n'

const PostingRow = ({ p, q, onOpen }: PostingRowProps) => {
  const toggleBookmark = useToggleBookmark()
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${p.company} ${p.title}`}
      onPress={() => {
        onOpen()
        router.push(postingPath(p.id))
      }}
      style={styles.row}
    >
      <View style={styles.logo(brandColor(p.company))}>
        <Text v="h3" weight="800" style={styles.initial}>
          {[...p.company][0]}
        </Text>
      </View>
      <View style={styles.body}>
        <Text v="c1" weight="600" color="t3" numberOfLines={1}>
          {p.company}
        </Text>
        <Text v="b1" weight="700" numberOfLines={1}>
          <Highlight text={p.title} q={q} weight="700" />
        </Text>
        <Text v="c1" color="t3" numberOfLines={1}>
          {p.location} · {careerLabel(p, LOCALE)}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={p.bookmarked ? UNBOOKMARK_LABEL : BOOKMARK_LABEL}
        accessibilityState={{ selected: p.bookmarked }}
        onPress={() => toggleBookmark(p)}
        hitSlop={POSTING_ROW_LAYOUT.pressableHitSlop}
      >
        <Icon name="bookmark" size={POSTING_ROW_LAYOUT.bookmarkIconSize} color={p.bookmarked ? 'acText' : 't4'} filled={p.bookmarked} />
      </Pressable>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[4], paddingHorizontal: theme.spacing[5], paddingVertical: theme.spacing[3] },
  logo: (brand: string) => ({ width: POSTING_LOGO.size, height: POSTING_LOGO.size, borderRadius: theme.radius.md, backgroundColor: brand, alignItems: 'center', justifyContent: 'center' }),
  initial: { color: onAccent, fontSize: POSTING_LOGO.initialSize, lineHeight: POSTING_LOGO.initialLine },
  body: { flex: 1, minWidth: 0, gap: 1 },
}))

export default PostingRow
