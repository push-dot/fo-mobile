import { LinearGradient } from 'expo-linear-gradient'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { HEX_ALPHA_CLEAR, PAGE_MODAL_FADE_LOCATIONS } from '../../constants'
import type { PageModalFadeProps } from '../../types'

const UP = { start: { x: 0, y: 1 }, end: { x: 0, y: 0 } } as const

const PageModalFade = ({ fill, fadeAbove }: PageModalFadeProps) =>
  fadeAbove ? (
    <>
      <View pointerEvents="none" style={styles.cover(fill)} />
      <LinearGradient pointerEvents="none" colors={[`${fill}${HEX_ALPHA_CLEAR}`, fill]} style={styles.fade(fadeAbove)} />
    </>
  ) : (
    <LinearGradient pointerEvents="none" colors={[fill, fill, `${fill}${HEX_ALPHA_CLEAR}`]} locations={[...PAGE_MODAL_FADE_LOCATIONS]} start={UP.start} end={UP.end} style={styles.inset} />
  )

const styles = StyleSheet.create({
  cover: (fill: string) => ({ position: 'absolute', inset: 0, backgroundColor: fill }),
  fade: (height: number) => ({ position: 'absolute', left: 0, right: 0, top: -height, height }),
  inset: { position: 'absolute', inset: 0 },
})

export default PageModalFade
