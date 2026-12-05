import { LinearGradient } from 'expo-linear-gradient'
import { Image } from 'expo-image'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { brandColor, cardCareerLabel } from '@push/shared'
import { hitSlopTo, photo, useColors } from '@/theme'
import { assetUrl } from '@/shared/infrastructure'
import { Icon, Text } from '@/shared/components'
import { useImageFailed } from '@/shared/hooks/use-image-failed'
import { BOOKMARK_ACTION, JOB_CARD, JOB_CARD_GRADIENT, TITLE_JOINER, JOB_CARD_LAYOUT } from '../constants'
import { bookmarkLabel, cardMediaHeight, companyInitial, shade } from '../utils/card'
import type { JobCardProps } from '../types'
import { LOCALE } from '@/shared/i18n'

const JobCard = ({ posting: p, width = JOB_CARD.width, onPress, onPressIn, onBookmark }: JobCardProps) => {
  const c = useColors()
  const brand = brandColor(p.company)
  const label = bookmarkLabel(p.bookmarked)
  const [failed, fail] = useImageFailed(p.imageUrl)
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${p.company} ${p.title}`}
      accessibilityActions={onBookmark ? [{ name: BOOKMARK_ACTION, label }] : undefined}
      onAccessibilityAction={(e) => {
        if (e.nativeEvent.actionName === BOOKMARK_ACTION) onBookmark?.()
      }}
      onPress={onPress}
      onPressIn={onPressIn}
      style={styles.card(width)}
    >
      <View style={styles.media(cardMediaHeight(width))}>
        {p.imageUrl && !failed ? (
          <Image source={{ uri: assetUrl(p.imageUrl) }} recyclingKey={p.id} style={styles.cover} contentFit="cover" cachePolicy="memory-disk" onError={fail} />
        ) : (
          <>
            <LinearGradient colors={[brand, shade(brand)]} start={JOB_CARD_GRADIENT.start} end={JOB_CARD_GRADIENT.end} style={styles.cover} />
            <Text v="h1" style={styles.initial}>
              {companyInitial(p.company)}
            </Text>
          </>
        )}
        <LinearGradient colors={['transparent', photo.shade]} style={styles.shade} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityState={{ selected: p.bookmarked }}
          onPress={onBookmark}
          hitSlop={hitSlopTo(JOB_CARD.bookmark)}
          style={styles.bookmark}
        >
          <Icon name="bookmark" size={JOB_CARD_LAYOUT.bookmarkIconSize} color={p.bookmarked ? c.acText : c.t1} filled={p.bookmarked} />
        </Pressable>
      </View>
      <View style={styles.meta}>
        <Text v="c1" weight="600" color="t3" numberOfLines={1}>
          {p.company}
        </Text>
        <Text v="b1" weight="700" numberOfLines={1}>
          {p.title}
        </Text>
        <Text v="c2" color="t3" numberOfLines={1}>
          {p.location}
          {TITLE_JOINER}
          {cardCareerLabel(p, LOCALE)}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: (width: number) => ({ width, gap: JOB_CARD_LAYOUT.cardGap }),
  media: (height: number) => ({ height, borderRadius: theme.radius.md, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }),
  cover: { position: 'absolute', inset: 0 },
  initial: { fontSize: JOB_CARD.initialSize, lineHeight: JOB_CARD.initialLine, color: photo.ink, letterSpacing: JOB_CARD_LAYOUT.initialLetterSpacing },
  shade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: JOB_CARD.shadeHeight },
  bookmark: {
    position: 'absolute',
    right: JOB_CARD.bookmarkInset,
    bottom: JOB_CARD.bookmarkInset,
    width: JOB_CARD.bookmark,
    height: JOB_CARD.bookmark,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.bg,
    boxShadow: '0 1px 4px rgba(0,0,0,.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: { gap: JOB_CARD_LAYOUT.metaGap },
}))

export default JobCard
