import { Animated, PixelRatio } from 'react-native'
import Svg from 'react-native-svg'
import { StyleSheet } from 'react-native-unistyles'
import { FILL } from './constants'
import type { MascotLayerProps } from './types'

const MascotLayer = ({ x, y, reach, unit, style, children }: MascotLayerProps) => {
  const ratio = PixelRatio.get()
  const px = unit * ratio
  const left = Math.floor((x - reach) * px)
  const top = Math.floor((y - reach) * px)
  const width = Math.ceil((x + reach) * px) - left
  const height = Math.ceil((y + reach) * px) - top
  return (
    <Animated.View style={[styles.layer(left / ratio, top / ratio, width / ratio, height / ratio), style]}>
      <Svg {...FILL} viewBox={`${left / px} ${top / px} ${width / px} ${height / px}`}>
        {children}
      </Svg>
    </Animated.View>
  )
}

const styles = StyleSheet.create(() => ({
  layer: (left: number, top: number, width: number, height: number) => ({ position: 'absolute', left, top, width, height }),
}))

export default MascotLayer
