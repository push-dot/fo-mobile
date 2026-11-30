import { GlassContainer, isGlassEffectAPIAvailable } from 'expo-glass-effect'
import { useEffect, useState, type ReactNode } from 'react'
import { Animated, Easing, Platform, Pressable, TextInput, View } from 'react-native'
import { Glass, GlassField, Icon, Text } from '@/shared/components'
import { fontFor, spacing, type, useColors } from '../../../../theme'
import { MATERIALS_LABEL, SEARCH_CLOSE, SEARCH_LABEL } from './copy'
import type { HomeChrome } from './metrics'

const MORPH_MS = 350

const glassMorph = Platform.OS === 'ios' && isGlassEffectAPIAvailable()

const BotHomeBar = ({
  chrome,
  lift,
  searching,
  query,
  onSearch,
  onMaterials,
  onChange,
  onClose,
}: {
  chrome: HomeChrome
  lift: number
  searching: boolean
  query: string
  onSearch: () => void
  onMaterials: () => void
  onChange: (value: string) => void
  onClose: () => void
}) => {
  const c = useColors()
  const radius = chrome.control / 2
  const row = {
    position: 'absolute' as const,
    left: 16,
    right: 16,
    bottom: lift,
    zIndex: 5,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  }
  const [open] = useState(() => new Animated.Value(searching ? 1 : 0))
  useEffect(() => {
    Animated.timing(open, { toValue: searching ? 1 : 0, duration: MORPH_MS, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start()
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
  const face = {
    width: chrome.control,
    height: chrome.control,
    borderRadius: radius,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: Platform.OS === 'android' ? c.fill : 'transparent',
  }
  const field = {
    flex: 1,
    height: chrome.control,
    borderRadius: radius,
    paddingLeft: spacing[4],
    paddingRight: 6,
    justifyContent: 'center' as const,
  }
  const fill = { flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing[2] }
  const input = { flex: 1, fontSize: chrome.control > 44 ? type.h2.fontSize : type.b1.fontSize, color: c.t1, padding: 0, ...fontFor('400') }
  const hint = { fontSize: chrome.control > 44 ? type.h2.fontSize : type.b1.fontSize, lineHeight: chrome.control > 44 ? 26 : type.b2.lineHeight }
  const shell = (child: ReactNode) => <GlassField style={field}>{child}</GlassField>
  const Row = glassMorph ? GlassContainer : View
  return (
    <Row spacing={chrome.barGap / 2} style={row} pointerEvents="box-none">
      <Animated.View style={side(0, 'marginRight')} pointerEvents={searching ? 'none' : 'auto'} accessibilityElementsHidden={searching}>
        <Glass interactive style={face}>
          <Pressable accessibilityRole="button" accessibilityLabel={MATERIALS_LABEL} onPress={onMaterials} style={face}>
            <Icon name="folder" size={22} />
          </Pressable>
        </Glass>
      </Animated.View>
      {searching
        ? shell(
            <View style={fill}>
              <Icon name="search" size={20} color="t3" />
              <TextInput
                allowFontScaling={chrome.noScale}
                autoFocus
                value={query}
                onChangeText={onChange}
                placeholder={SEARCH_LABEL}
                placeholderTextColor={c.t3}
                accessibilityLabel={SEARCH_LABEL}
                style={input}
                returnKeyType="search"
              />
            </View>,
          )
        : shell(
            <Pressable accessibilityRole="button" accessibilityLabel={SEARCH_LABEL} onPress={onSearch} style={fill}>
              <Icon name="search" size={20} color="t3" />
              <Text allowFontScaling={chrome.noScale} color="t3" style={hint}>
                {SEARCH_LABEL}
              </Text>
            </Pressable>,
          )}
      <Animated.View style={side(1, 'marginLeft')} pointerEvents={searching ? 'auto' : 'none'} accessibilityElementsHidden={!searching}>
        <Glass interactive style={face}>
          <Pressable accessibilityRole="button" accessibilityLabel={SEARCH_CLOSE} onPress={onClose} style={face}>
            <Icon name="x" size={20} />
          </Pressable>
        </Glass>
      </Animated.View>
    </Row>
  )
}

export default BotHomeBar
