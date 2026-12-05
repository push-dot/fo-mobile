import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { monthDay } from '@push/shared'
import { Text } from '@/shared/components'
import { pushDocPath } from '@/shared/navigation/routes'
import { PUSH_CARD_RADIUS, PUSH_CARD_WIDTH, PUSH_CARD_LAYOUT } from '../constants'
import type { PushCardProps } from '../types'
import { pushCardLabel, pushCardLines } from '../utils'
import FitRing from './fit-ring'
import { LOCALE } from '@/shared/i18n'

const PushCard = ({ doc, application }: PushCardProps) => {
  const lines = pushCardLines(doc, application)
  const date = monthDay(doc.updatedAt, LOCALE)
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={pushCardLabel(lines, date)}
      onPress={() => router.push(pushDocPath(doc.id))}
      style={styles.card}
    >
      <View style={styles.head}>
        <View style={styles.body}>
          <Text v="h2" weight="800" numberOfLines={1} style={styles.title}>
            {lines.title}
          </Text>
          {lines.company ? (
            <Text v="c1" weight="600" color="t2" numberOfLines={1}>
              {lines.company}
            </Text>
          ) : null}
        </View>
        {lines.score ? <FitRing score={lines.score} /> : null}
      </View>
      <View style={styles.doc}>
        <Text v="c1" weight="600" numberOfLines={1} style={styles.docName}>
          {lines.doc}
        </Text>
        {date ? (
          <Text v="c1" color="t2">
            {date}
          </Text>
        ) : null}
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: {
    width: PUSH_CARD_WIDTH,
    borderRadius: PUSH_CARD_RADIUS,
    borderWidth: 1,
    borderColor: theme.colors.line,
    backgroundColor: theme.colors.paper,
    padding: theme.spacing[2],
  },
  head: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing[3],
    paddingTop: theme.spacing[4],
    paddingHorizontal: theme.spacing[3],
    paddingBottom: theme.spacing[5],
  },
  body: { flex: 1, minWidth: 0 },
  title: { lineHeight: PUSH_CARD_LAYOUT.titleLineHeight, letterSpacing: PUSH_CARD_LAYOUT.titleLetterSpacing },
  doc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.bg2,
    padding: theme.spacing[3],
  },
  docName: { flex: 1 },
}))

export default PushCard
