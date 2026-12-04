import { GlassContainer, isGlassEffectAPIAvailable } from 'expo-glass-effect'
import { useEffect, useState, type ReactNode } from 'react'
import { Animated, Easing, Platform, Pressable, TextInput, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Glass, GlassField, Icon, Text } from '@/shared/components'
import { fontFor, useColors } from '@/theme'
import { MATERIALS_LABEL, SEARCH_CLOSE, SEARCH_LABEL, HOME_BAR_MORPH_MS, HOME_BAR_BIG_CONTROL, BOT_HOME_BAR_LAYOUT } from '../../constants'
import type { BotHomeBarProps } from '../../types'

const glassMorph = Platform.OS === 'ios' && isGlassEffectAPIAvailable()

const BotHomeBar = ({ chrome, lift, searching, query, onSearch, onMaterials, onChange, onClose }: BotHomeBarProps) => {
  const c = useColors()
  const [open] = useState(() => new Animated.Value(searching ? 1 : 0))
  useEffect(() => {
    Animated.timing(open, { toValue: searching ? 1 : 0, duration: HOME_BAR_MORPH_MS, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start()
  }, [open, searching])
  const side = (shownAt: 0 | 1, edge: 'marginLeft' | 'marginRight') => {
    const range = shownAt ? [0, 1] : [1, 0]
    return {
      width: open.interpolate({ inputRange: [0, 1], outputRange: range.map((v) => v * chrome.control) }),
      [edge]: open.interpolate({ inputRange: [0, 1], outputRange: range.map((v) => v * chrome.barGap) }),
      opacity: open.interpolate({ inputRange: [0, 1], outputRange: range }),
      overflow: 'hidden' as const,
    }
  }
  const face = styles.face(chrome.control)
  const fill = styles.fill
  const shell = (child: ReactNode) => <GlassField style={styles.field(chrome.control)}>{child}</GlassField>
  const Row = glassMorph ? GlassContainer : View
  return (
    <Row spacing={chrome.barGap / 2} style={styles.row(lift)} pointerEvents="box-none">
      <Animated.View style={side(0, 'marginRight')} pointerEvents={searching ? 'none' : 'auto'} accessibilityElementsHidden={searching}>
        <Glass interactive style={face}>
          <Pressable accessibilityRole="button" accessibilityLabel={MATERIALS_LABEL} onPress={onMaterials} style={face}>
            <Icon name="folder" size={BOT_HOME_BAR_LAYOUT.folderIconSize} />
          </Pressable>
        </Glass>
      </Animated.View>
      {searching
        ? shell(
            <View style={fill}>
              <Icon name="search" size={BOT_HOME_BAR_LAYOUT.searchIconSize} color="t3" />
              <TextInput
                allowFontScaling={chrome.noScale}
                autoFocus
                value={query}
                onChangeText={onChange}
                placeholder={SEARCH_LABEL}
                placeholderTextColor={c.t3}
                accessibilityLabel={SEARCH_LABEL}
                style={[styles.input(chrome.control > HOME_BAR_BIG_CONTROL), fontFor('400')]}
                accessibilityRole="search"
                returnKeyType="search"
              />
            </View>,
          )
        : shell(
            <Pressable accessibilityRole="button" accessibilityLabel={SEARCH_LABEL} onPress={onSearch} style={fill}>
              <Icon name="search" size={BOT_HOME_BAR_LAYOUT.searchIconSize} color="t3" />
              <Text allowFontScaling={chrome.noScale} color="t3" style={styles.hint(chrome.control > HOME_BAR_BIG_CONTROL)}>
                {SEARCH_LABEL}
              </Text>
            </Pressable>,
          )}
      <Animated.View style={side(1, 'marginLeft')} pointerEvents={searching ? 'auto' : 'none'} accessibilityElementsHidden={!searching}>
        <Glass interactive style={face}>
          <Pressable accessibilityRole="button" accessibilityLabel={SEARCH_CLOSE} onPress={onClose} style={face}>
            <Icon name="x" size={BOT_HOME_BAR_LAYOUT.xIconSize} />
          </Pressable>
        </Glass>
      </Animated.View>
    </Row>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: (bottom: number) => ({ position: 'absolute', left: BOT_HOME_BAR_LAYOUT.rowLeft, right: BOT_HOME_BAR_LAYOUT.rowRight, bottom, zIndex: BOT_HOME_BAR_LAYOUT.rowZIndex, flexDirection: 'row', alignItems: 'center' }),
  face: (size: number) => ({
    width: size,
    height: size,
    borderRadius: size / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Platform.OS === 'android' ? theme.colors.fill : 'transparent',
  }),
  field: (size: number) => ({ flex: 1, height: size, borderRadius: size / 2, paddingLeft: theme.spacing[4], paddingRight: BOT_HOME_BAR_LAYOUT.fieldPaddingRight, justifyContent: 'center' }),
  fill: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  input: (big: boolean) => ({ flex: 1, fontSize: big ? theme.type.h2.fontSize : theme.type.b1.fontSize, color: theme.colors.t1, padding: 0 }),
  hint: (big: boolean) => ({ fontSize: big ? theme.type.h2.fontSize : theme.type.b1.fontSize, lineHeight: big ? BOT_HOME_BAR_LAYOUT.hintLineHeightBig : theme.type.b2.lineHeight }),
}))

export default BotHomeBar
