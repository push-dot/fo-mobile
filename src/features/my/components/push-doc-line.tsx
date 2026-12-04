import { monthDay } from '@push/shared'
import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { lineRing } from '@/theme'
import { MY_ROUTES, PUSH_DOC_LINE_LAYOUT } from '../constants'
import type { PushDocLineProps } from '../types'
import { pushCardLabel, pushCardLines, pushDocSub } from '../utils'
import FitRing from './fit-ring'
import { LOCALE } from '@/shared/i18n'

const PushDocLine = ({ doc, application }: PushDocLineProps) => {
  const lines = pushCardLines(doc, application)
  const date = monthDay(doc.updatedAt, LOCALE)
  const sub = pushDocSub(lines, date)
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={pushCardLabel(lines, date)}
      onPress={() => router.push({ pathname: MY_ROUTES.pushDoc, params: { id: doc.id } })}
      style={styles.line}
    >
      <View style={styles.body}>
        <View style={styles.head}>
          <Text v="h3" weight="800" numberOfLines={1} style={styles.title}>
            {lines.title}
          </Text>
          {lines.company ? (
            <Text v="c1" weight="600" color="t2" numberOfLines={1}>
              {lines.company}
            </Text>
          ) : null}
        </View>
        {sub ? (
          <Text v="c1" color="t2" numberOfLines={1} style={styles.sub}>
            {sub}
          </Text>
        ) : null}
      </View>
      {lines.score ? <FitRing score={lines.score} /> : null}
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[4],
    borderRadius: theme.radius.card,
    ...lineRing(theme.colors),
    paddingVertical: theme.spacing[4],
    paddingLeft: theme.spacing[5],
    paddingRight: theme.spacing[4],
  },
  body: { flex: 1, minWidth: 0 },
  head: { flexDirection: 'row', alignItems: 'baseline', gap: PUSH_DOC_LINE_LAYOUT.headGap },
  title: { flexShrink: 1 },
  sub: { marginTop: theme.spacing[1] },
}))

export default PushDocLine
