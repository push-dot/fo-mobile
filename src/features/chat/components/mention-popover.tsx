import { useEffect, useRef, type ComponentRef } from 'react'
import { Platform, ScrollView, View, useWindowDimensions } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { spacing } from '@/theme'
import { Text } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import { toBoxShadow } from '@/shared/utils'
import { useMentionGroups } from '../hooks'
import { filterMentions, mentionMaxHeight } from '../utils/mentions'
import { MENTION_APPEAR_MS, mentionListMarginBottom, MENTION_POPOVER_LAYOUT } from '../constants'
import Appear from './motion'
import { mentionEmptyText } from '../utils/copy'
import MentionRow from './mention-row'
import type { MentionPopoverProps } from '../types'

const MentionPopover = ({ query, onPick }: MentionPopoverProps) => {
  const { height } = useWindowDimensions()
  const insets = useSafeAreaInsets()
  const keyboard = useKeyboardHeight()
  const maxHeight = mentionMaxHeight(height, insets.top, keyboard || insets.bottom + spacing[4])
  const groups = filterMentions(useMentionGroups(), query)
  const firstId = query ? groups[0]?.items[0]?.id : undefined
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null)
  const toTop = () => scroll.current?.scrollTo({ y: 0, animated: false })
  useEffect(toTop, [query])
  return (
    <Appear duration={MENTION_APPEAR_MS} style={styles.appear}>
      <View style={styles.card}>
        <ScrollView ref={scroll} onLayout={toTop} style={styles.scroll(maxHeight)} contentContainerStyle={styles.content} keyboardShouldPersistTaps="always">
          {groups.length === 0 ? (
            <Text v="b2" color="t3" style={styles.empty}>
              {mentionEmptyText(query)}
            </Text>
          ) : (
            groups.map((g) => (
              <View key={g.title}>
                <Text v="c2" weight="700" color="t3" style={styles.group}>
                  {g.title}
                </Text>
                {g.items.map((m) => (
                  <MentionRow key={m.id} group={g.title} item={m} first={m.id === firstId} onPick={onPick} />
                ))}
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </Appear>
  )
}

const ios = Platform.OS === 'ios'

const styles = StyleSheet.create((theme) => ({
  appear: { marginBottom: mentionListMarginBottom },
  card: {
    ...(ios ? theme.shadow.pop : { boxShadow: toBoxShadow(theme.shadow.pop) }),
    borderRadius: ios ? MENTION_POPOVER_LAYOUT.cardRadiusIos : theme.radius.lg,
    backgroundColor: ios ? theme.colors.bg : theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.line,
    overflow: 'hidden',
  },
  scroll: (maxHeight: number) => ({ maxHeight }),
  content: { padding: theme.spacing[2] },
  empty: { padding: MENTION_POPOVER_LAYOUT.emptyPadding },
  group: { paddingTop: MENTION_POPOVER_LAYOUT.groupPaddingTop, paddingHorizontal: MENTION_POPOVER_LAYOUT.groupPaddingHorizontal, paddingBottom: MENTION_POPOVER_LAYOUT.groupPaddingBottom },
}))

export default MentionPopover
