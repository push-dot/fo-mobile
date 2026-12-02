import { useState } from 'react'
import { Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { sheetHeaderTop } from '@/shared/navigation/sheet-header'
import { spacing } from '@/theme'
import Blur from './blur'
import GlassButton from './glass-button'
import { BACK_LABEL, TOP_BAR, TOP_BAR_EDGE, TOP_BAR_TITLE_MARGIN } from './constants'
import Text from './text'
import { useXlChrome } from '@/shared/hooks/use-xl-chrome'
import type { TopBarProps } from './types'

const ios = Platform.OS === 'ios'

const TopBar = ({ title, left, onBack, back = {}, reserveBack, right, safeTop = true, sheet = false, backdrop, variant = 'default', pillRight = false }: TopBarProps) => {
  const translucent = backdrop === 'translucent'
  const transparent = backdrop === 'transparent'
  const tall = variant === 'tall'
  const insets = useSafeAreaInsets()
  const { xl, row: baseRow, button } = useXlChrome()
  const row = tall && !xl ? TOP_BAR.tallRow : baseRow
  const solidTall = tall && !ios
  const veil = translucent && !solidTall
  const flat = ios && !sheet && !tall
  const [sides, setSides] = useState({ start: 0, end: 0 })
  const room = Math.max(sides.start, sides.end) + TOP_BAR_TITLE_MARGIN
  return (
    <View
      style={[styles.bar(safeTop ? sheetHeaderTop(Platform.OS, sheet, insets.top, row) : 0), !(veil || transparent || flat) && styles.solid, solidTall && styles.divided]}
    >
      {veil ? (
        <>
          <Blur intensity={TOP_BAR.blur} style={StyleSheet.absoluteFill} />
          <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.veil]} />
        </>
      ) : null}
      <View style={[styles.row(row, onBack ? (ios ? TOP_BAR_EDGE.ios : TOP_BAR_EDGE.other) : spacing[5]), tall && styles.rowTall]}>
        <View style={styles.start} onLayout={(e) => setSides((cur) => ({ ...cur, start: e.nativeEvent.layout.x + e.nativeEvent.layout.width }))}>
          {onBack ? <GlassButton circle={tall || !!back.circle} actions={[{ icon: back.icon ?? 'back', label: back.label ?? BACK_LABEL, onPress: onBack }]} /> : reserveBack ? <View style={styles.square(button)} /> : null}
        </View>
        {left ? <View style={styles.fill}>{left}</View> : <View style={styles.fill} />}
        <View
          onLayout={(e) => setSides((cur) => ({ ...cur, end: e.nativeEvent.layout.width + (tall ? spacing[4] : (ios ? TOP_BAR_EDGE.ios : TOP_BAR_EDGE.other)) }))}
          style={[styles.end(onBack || reserveBack ? button : 0, ios ? (tall ? TOP_BAR.tallRightGap : TOP_BAR.rightGap) : TOP_BAR.androidRightGap), !!(flat && title && right && !pillRight) && styles.endMargin]}
        >
          {right}
        </View>
        {title ? (
          <View pointerEvents="none" style={styles.title(room)}>
            <Text v="h3" numberOfLines={1} accessibilityRole="header" style={styles.titleText}>
              {title}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  bar: (paddingTop: number) => ({ paddingTop, borderBottomWidth: 0, borderBottomColor: theme.colors.line, zIndex: TOP_BAR.zIndex }),
  solid: { backgroundColor: theme.colors.bg },
  divided: { borderBottomWidth: 1 },
  veil: { backgroundColor: theme.colors.bg, opacity: TOP_BAR.veilOpacity },
  row: (minHeight: number, paddingLeft: number) => ({ minHeight, flexDirection: 'row', alignItems: 'center', paddingLeft, paddingRight: (ios ? TOP_BAR_EDGE.ios : TOP_BAR_EDGE.other), gap: TOP_BAR.rowGap }),
  rowTall: { paddingLeft: theme.spacing[4], paddingRight: theme.spacing[4], gap: TOP_BAR.tallGap },
  start: { flexDirection: 'row', alignItems: 'center' },
  square: (size: number) => ({ width: size, height: size }),
  fill: { flex: 1 },
  end: (minWidth: number, gap: number) => ({ minWidth, marginLeft: 0, flexDirection: 'row', justifyContent: 'flex-end', gap }),
  endMargin: { marginLeft: TOP_BAR.rightMargin },
  title: (room: number) => ({ position: 'absolute', left: room, right: room, top: 0, bottom: 0, justifyContent: 'center' }),
  titleText: { textAlign: 'center' },
}))

export default TopBar
