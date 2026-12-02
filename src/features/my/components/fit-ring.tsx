import { View } from 'react-native'
import Svg, { Circle } from 'react-native-svg'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { useColors } from '@/theme'
import { fitScoreLabel } from '../utils'
import { FIT_RINGS, FIT_RING_LAYOUT } from '../constants'
import type { FitRingProps } from '../types'

const FitRing = ({ score, kind = 'row' }: FitRingProps) => {
  const c = useColors()
  const { size, r, stroke, v, fontSize, lineHeight } = FIT_RINGS[kind]
  const length = 2 * Math.PI * r
  return (
    <View accessibilityLabel={fitScoreLabel(score)} style={styles.ring(size)}>
      <Svg width={size} height={size} style={styles.track}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={c.fill2} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={c.ac}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(Number(score) / FIT_RING_LAYOUT.circleStrokeDasharray) * length} ${length}`}
          fill="none"
        />
      </Svg>
      <Text v={v} weight="800" style={styles.score(fontSize, lineHeight)}>
        {score}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  ring: (size: number) => ({ width: size, height: size, alignItems: 'center', justifyContent: 'center' }),
  track: { position: 'absolute', transform: [{ rotate: '-90deg' }] },
  score: (fontSize: number, lineHeight: number) => ({ fontSize, lineHeight, fontVariant: ['tabular-nums'] }),
})

export default FitRing
